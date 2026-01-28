import { Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { MallEntity, ServiceItemEntity } from '@src/entities';
import {
  CreateMallsDto,
  ListMallsResponseDto,
  UpdateMallsDto,
} from '@src/modules/admin/mall/dto/admin.mall.dto';
import { MallStatuses, MallTypes } from '@shared/enums';
import { AdminBannersRepository } from '@modules/admin/banner/repositories';
import { AdminVideosRepository } from '@modules/admin/video/repositories';
import { BannerDTO } from '@modules/admin/banner/dto';
import { VideoDTO } from '@modules/admin/video/dto';
import { omitValue } from '@shared/utils';

@Injectable()
export class AdminMallsRepository {
  constructor(
    @InjectRepository(MallEntity)
    private readonly _mallRepository: Repository<MallEntity>,
    private readonly _adminBannersRepository: AdminBannersRepository,
    private readonly _adminVideosRepository: AdminVideosRepository,
  ) {}

  async findByTitle(title: string): Promise<MallEntity> {
    return this._mallRepository.findOneBy({ title: { ru: title } });
  }

  async saveMall(
    createMallDto: CreateMallsDto,
    service_items: ServiceItemEntity[],
  ): Promise<MallEntity> {
    const { banners, videos, ...dto } = createMallDto;
    const ruBanner = await this._adminBannersRepository.findById(banners.ruId);
    if (!ruBanner) throw new NotFoundException('Banner не найден (ru)');
    const enBanner = await this._adminBannersRepository.findById(banners.enId);
    if (!enBanner) throw new NotFoundException('Banner не найден (en)');
    const kyBanner = await this._adminBannersRepository.findById(banners.kyId);
    if (!kyBanner) throw new NotFoundException('Banner не найден (ky)');
    await Promise.all([ruBanner, enBanner, kyBanner]);

    const bannersDTO: BannerDTO = { ru: ruBanner, en: enBanner, ky: kyBanner };

    let videosDTO: VideoDTO | null = null;

    if (createMallDto.videos) {
      const ruVideo = await this._adminVideosRepository.findById(videos.ruId);
      if (!ruVideo) throw new NotFoundException('Video не найдено (ru)');
      const enVideo = await this._adminVideosRepository.findById(videos.enId);
      if (!enVideo) throw new NotFoundException('Video не найдено (en)');
      const kyVideo = await this._adminVideosRepository.findById(videos.kyId);
      if (!kyVideo) throw new NotFoundException('Video не найдено (kg)');
      await Promise.all([ruVideo, enVideo, kyVideo]);
      videosDTO = { ru: ruVideo, en: enVideo, ky: kyVideo };
    }
    return this._mallRepository.save({
      ...dto,
      banners: bannersDTO,
      videos: videosDTO,
      service_items,
      status: MallStatuses.active,
    });
  }

  async updateMall(
    id: number,
    updateMallDto: UpdateMallsDto,
    serviceItems?: ServiceItemEntity[],
  ): Promise<MallEntity> {
    const { banners, videos, ...dto } = await omitValue(updateMallDto, [
      'service_items_ids',
    ]);
    const data: any = { updatedAt: new Date(), ...dto };
    if (serviceItems) {
      data.service_items = serviceItems;
    }
    if (banners) {
      const ru = await this._adminBannersRepository.findById(banners.ruId);
      if (!ru) throw new NotFoundException('Banner не найден (ru)');
      const en = await this._adminBannersRepository.findById(banners.enId);
      if (!en) throw new NotFoundException('Banner не найден (en)');
      const ky = await this._adminBannersRepository.findById(banners.kyId);
      if (!ky) throw new NotFoundException('Banner не найден (ky)');
      await Promise.all([ru, en, ky]);
      data.banners = {
        ru,
        en,
        ky,
      };
    }

    if (videos) {
      const ru = await this._adminVideosRepository.findById(videos.ruId);
      if (!ru) throw new NotFoundException('Video не найдено (ru)');
      const en = await this._adminVideosRepository.findById(videos.enId);
      if (!en) throw new NotFoundException('Video не найдено (en)');
      const ky = await this._adminVideosRepository.findById(videos.kyId);
      if (!ky) throw new NotFoundException('Video не найдено (kg)');
      await Promise.all([ru, en, ky]);
      data.videos = {
        ru,
        en,
        ky,
      };
    }

    await this._mallRepository.update(id, {
      ...data,
    });
    return this.findById(id);
  }

  async listMall(
    skip: number,
    take: number,
    mall_type: MallTypes,
  ): Promise<ListMallsResponseDto> {
    const [mall, amount] = await this._mallRepository.findAndCount({
      skip,
      take,
      where: { mall_type },
      order: { createdAt: 'DESC' },
      relations: ['service_items'],
    });
    return {
      amount,
      items: mall,
    };
  }

  async findById(id: number): Promise<MallEntity> {
    return this._mallRepository.findOne({
      where: {
        id,
      },
      relations: ['service_items'],
    });
  }

  async hardDeleteMall(id: string): Promise<void> {
    await this._mallRepository.delete(id);
  }

  async find() {
    return await this._mallRepository.find();
  }
}
