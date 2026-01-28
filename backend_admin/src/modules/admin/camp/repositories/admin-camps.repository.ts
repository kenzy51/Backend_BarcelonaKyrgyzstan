import { Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CampEntity, ServiceItemEntity } from '@src/entities';
import {
  CreateCampsDto,
  ListCampsResponseDto,
  UpdateCampsDto,
} from '@src/modules/admin/camp/dto/admin.camp.dto';
import { CampStatuses, CampTypes } from '@shared/enums';
import { AdminBannersRepository } from '@modules/admin/banner/repositories';
import { AdminVideosRepository } from '@modules/admin/video/repositories';
import { BannerDTO } from '@modules/admin/banner/dto';
import { VideoDTO } from '@modules/admin/video/dto';
import { omitValue } from '@shared/utils';

@Injectable()
export class AdminCampsRepository {
  constructor(
    @InjectRepository(CampEntity)
    private readonly _campRepository: Repository<CampEntity>,
    private readonly _adminBannersRepository: AdminBannersRepository,
    private readonly _adminVideosRepository: AdminVideosRepository,
  ) {}

  async findByTitle(title: string): Promise<CampEntity> {
    return this._campRepository.findOneBy({ title: { ru: title } });
  }

  async saveCamp(
    createCampDto: CreateCampsDto,
    service_items: ServiceItemEntity[],
  ): Promise<CampEntity> {
    const { banners, videos, ...dto } = createCampDto;
    const ruBanner = await this._adminBannersRepository.findById(banners.ruId);
    if (!ruBanner) throw new NotFoundException('Banner не найден (ru)');
    const enBanner = await this._adminBannersRepository.findById(banners.enId);
    if (!enBanner) throw new NotFoundException('Banner не найден (en)');
    const kyBanner = await this._adminBannersRepository.findById(banners.kyId);
    if (!kyBanner) throw new NotFoundException('Banner не найден (ky)');
    await Promise.all([ruBanner, enBanner, kyBanner]);

    const bannersDTO: BannerDTO = { ru: ruBanner, en: enBanner, ky: kyBanner };

    let videosDTO: VideoDTO | null = null;

    if (createCampDto.videos) {
      const ruVideo = await this._adminVideosRepository.findById(videos.ruId);
      if (!ruVideo) throw new NotFoundException('Video не найдено (ru)');
      const enVideo = await this._adminVideosRepository.findById(videos.enId);
      if (!enVideo) throw new NotFoundException('Video не найдено (en)');
      const kyVideo = await this._adminVideosRepository.findById(videos.kyId);
      if (!kyVideo) throw new NotFoundException('Video не найдено (kg)');
      await Promise.all([ruVideo, enVideo, kyVideo]);
      videosDTO = { ru: ruVideo, en: enVideo, ky: kyVideo };
    }
    return this._campRepository.save({
      ...dto,
      banners: bannersDTO,
      videos: videosDTO,
      service_items,
      status: CampStatuses.active,
    });
  }

  async updateCamp(
    id: number,
    updateCampDto: UpdateCampsDto,
    serviceItemsToAdd?: ServiceItemEntity[],
    serviceItemsToRemove?: number[],
  ): Promise<CampEntity> {
    const { banners, videos, ...dto } = await omitValue(updateCampDto, [
      'service_items_ids',
    ]);
    const data: any = { updatedAt: new Date(), ...dto };
    const camp = await this.findById(id);
    if (serviceItemsToRemove && serviceItemsToRemove.length) {
      camp.service_items = camp.service_items.filter(
        (item) => !serviceItemsToRemove.includes(item.id),
      );
    }
    if (serviceItemsToAdd && serviceItemsToAdd.length) {
      camp.service_items.push(...serviceItemsToAdd);
    }
    Object.assign(camp, data);

    if (banners) {
      const ru = await this._adminBannersRepository.findById(banners.ruId);
      if (!ru) throw new NotFoundException('Banner не найден (ru)');
      const en = await this._adminBannersRepository.findById(banners.enId);
      if (!en) throw new NotFoundException('Banner не найден (en)');
      const ky = await this._adminBannersRepository.findById(banners.kyId);
      if (!ky) throw new NotFoundException('Banner не найден (ky)');
      await Promise.all([ru, en, ky]);
      camp.banners = {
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
      camp.videos = {
        ru,
        en,
        ky,
      };
    } else {
      camp.videos = null;
    }

    await this._campRepository.save(camp);

    return this.findById(id);
  }

  async listCamp(
    skip: number,
    take: number,
    camp_type: CampTypes,
  ): Promise<ListCampsResponseDto> {
    const [camp, amount] = await this._campRepository.findAndCount({
      skip,
      take,
      where: { camp_type },
      order: { createdAt: 'DESC' },
      relations: ['service_items'],
    });
    return {
      amount,
      items: camp,
    };
  }

  async findById(id: number): Promise<CampEntity> {
    return this._campRepository.findOne({
      where: { id },
      relations: ['service_items'],
    });
  }

  async hardDeleteCamp(id: string): Promise<void> {
    await this._campRepository.delete(id);
  }

  async find() {
    return await this._campRepository.find();
  }
}
