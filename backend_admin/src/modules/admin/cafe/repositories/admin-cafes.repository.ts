import { Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CafeEntity, ServiceItemEntity } from '@src/entities';
import {
  CreateCafesDto,
  ListCafesResponseDto,
  UpdateCafesDto,
} from '@src/modules/admin/cafe/dto/admin.cafe.dto';
import { CafeStatuses, CafeTypes } from '@shared/enums';
import { BannerDTO } from '@modules/admin/banner/dto';
import { AdminBannersRepository } from '@modules/admin/banner/repositories';
import { AdminVideosRepository } from '@modules/admin/video/repositories';
import { VideoDTO } from '@modules/admin/video/dto';
import { omitValue } from '@shared/utils';

@Injectable()
export class AdminCafesRepository {
  constructor(
    @InjectRepository(CafeEntity)
    private readonly _cafeRepository: Repository<CafeEntity>,
    @InjectRepository(ServiceItemEntity)
    private readonly _serviceItemRepository: Repository<ServiceItemEntity>,
    private readonly _adminBannersRepository: AdminBannersRepository,
    private readonly _adminVideosRepository: AdminVideosRepository,
  ) {}

  async findByTitle(title: string): Promise<CafeEntity> {
    return this._cafeRepository.findOne({
      where: { title: { ru: title } },
      relations: ['service_items'],
    });
  }

  async saveCafe(
    createCafeDto: CreateCafesDto,
    service_items: ServiceItemEntity[],
  ): Promise<CafeEntity> {
    const { banners, videos, ...dto } = createCafeDto;
    const ruBanner = await this._adminBannersRepository.findById(banners.ruId);
    if (!ruBanner) throw new NotFoundException('Banner не найден (ru)');
    const enBanner = await this._adminBannersRepository.findById(banners.enId);
    if (!enBanner) throw new NotFoundException('Banner не найден (en)');
    const kyBanner = await this._adminBannersRepository.findById(banners.kyId);
    if (!kyBanner) throw new NotFoundException('Banner не найден (ky)');
    await Promise.all([ruBanner, enBanner, kyBanner]);

    const bannersDTO: BannerDTO = { ru: ruBanner, en: enBanner, ky: kyBanner };

    let videosDTO: VideoDTO | null = null;

    if (createCafeDto.videos) {
      const ruVideo = await this._adminVideosRepository.findById(videos.ruId);
      if (!ruVideo) throw new NotFoundException('Video не найдено (ru)');
      const enVideo = await this._adminVideosRepository.findById(videos.enId);
      if (!enVideo) throw new NotFoundException('Video не найдено (en)');
      const kyVideo = await this._adminVideosRepository.findById(videos.kyId);
      if (!kyVideo) throw new NotFoundException('Video не найдено (kg)');
      await Promise.all([ruVideo, enVideo, kyVideo]);
      videosDTO = { ru: ruVideo, en: enVideo, ky: kyVideo };
    }
    return this._cafeRepository.save({
      ...dto,
      banners: bannersDTO,
      videos: videosDTO,
      service_items,
      status: CafeStatuses.active,
    });
  }

  async updateCafe(
    id: number,
    updateCafeDto: UpdateCafesDto,
    serviceItemsToAdd?: ServiceItemEntity[],
    serviceItemsToRemove?: number[],
  ): Promise<CafeEntity> {
    const { banners, videos, ...dto } = await omitValue(updateCafeDto, [
      'service_items_ids',
    ]);
    const data: any = { updatedAt: new Date(), ...dto };
    const cafe = await this.findById(id);
    if (serviceItemsToRemove && serviceItemsToRemove.length) {
      cafe.service_items = cafe.service_items.filter(
        (item) => !serviceItemsToRemove.includes(item.id),
      );
    }
    if (serviceItemsToAdd && serviceItemsToAdd.length) {
      cafe.service_items.push(...serviceItemsToAdd);
    }
    Object.assign(cafe, data);

    if (banners) {
      const ru = await this._adminBannersRepository.findById(banners.ruId);
      if (!ru) throw new NotFoundException('Banner не найден (ru)');
      const en = await this._adminBannersRepository.findById(banners.enId);
      if (!en) throw new NotFoundException('Banner не найден (en)');
      const ky = await this._adminBannersRepository.findById(banners.kyId);
      if (!ky) throw new NotFoundException('Banner не найден (ky)');
      await Promise.all([ru, en, ky]);
      cafe.banners = {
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
      cafe.videos = {
        ru,
        en,
        ky,
      };
    } else {
      cafe.videos = null;
    }

    await this._cafeRepository.save(cafe);

    return this.findById(id);
  }

  async listCafe(
    skip: number,
    take: number,
    cafe_type: CafeTypes,
  ): Promise<ListCafesResponseDto> {
    const [cafe, amount] = await this._cafeRepository.findAndCount({
      skip,
      take,
      where: { cafe_type },
      order: { createdAt: 'DESC' },
      relations: ['service_items'],
    });
    return {
      amount,
      items: cafe,
    };
  }

  async findById(id: number): Promise<CafeEntity> {
    return this._cafeRepository.findOne({
      where: { id },
      relations: ['service_items'],
    });
  }

  async find() {
    return await this._cafeRepository.find();
  }

  async hardDeleteCafe(id: string): Promise<void> {
    await this._cafeRepository.delete(id);
  }
}
