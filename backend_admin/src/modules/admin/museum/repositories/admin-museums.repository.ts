import { Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { MuseumEntity, ServiceItemEntity } from '@src/entities';
import {
  CreateMuseumsDto,
  ListMuseumsResponseDto,
  UpdateMuseumsDto,
} from '@src/modules/admin/museum/dto/admin.museum.dto';
import { MuseumStatuses, MuseumTypes } from '@shared/enums';
import { AdminBannersRepository } from '@modules/admin/banner/repositories';
import { AdminVideosRepository } from '@modules/admin/video/repositories';
import { BannerDTO } from '@modules/admin/banner/dto';
import { VideoDTO } from '@modules/admin/video/dto';
import { omitValue } from '@shared/utils';

@Injectable()
export class AdminMuseumsRepository {
  constructor(
    @InjectRepository(MuseumEntity)
    private readonly _museumRepository: Repository<MuseumEntity>,
    @InjectRepository(ServiceItemEntity)
    private readonly _serviceItemRepository: Repository<ServiceItemEntity>,
    private readonly _adminBannersRepository: AdminBannersRepository,
    private readonly _adminVideosRepository: AdminVideosRepository,
  ) {}

  async findByTitle(title: string): Promise<MuseumEntity> {
    return this._museumRepository.findOneBy({ title: { ru: title } });
  }

  async saveMuseum(
    createMuseumDto: CreateMuseumsDto,
    service_items: ServiceItemEntity[],
  ): Promise<MuseumEntity> {
    const { banners, videos, ...dto } = createMuseumDto;
    const ruBanner = await this._adminBannersRepository.findById(banners.ruId);
    if (!ruBanner) throw new NotFoundException('Banner не найден (ru)');
    const enBanner = await this._adminBannersRepository.findById(banners.enId);
    if (!enBanner) throw new NotFoundException('Banner не найден (en)');
    const kyBanner = await this._adminBannersRepository.findById(banners.kyId);
    if (!kyBanner) throw new NotFoundException('Banner не найден (ky)');
    await Promise.all([ruBanner, enBanner, kyBanner]);

    const bannersDTO: BannerDTO = { ru: ruBanner, en: enBanner, ky: kyBanner };

    let videosDTO: VideoDTO | null = null;

    if (createMuseumDto.videos) {
      const ruVideo = await this._adminVideosRepository.findById(videos.ruId);
      if (!ruVideo) throw new NotFoundException('Video не найдено (ru)');
      const enVideo = await this._adminVideosRepository.findById(videos.enId);
      if (!enVideo) throw new NotFoundException('Video не найдено (en)');
      const kyVideo = await this._adminVideosRepository.findById(videos.kyId);
      if (!kyVideo) throw new NotFoundException('Video не найдено (kg)');
      await Promise.all([ruVideo, enVideo, kyVideo]);
      videosDTO = { ru: ruVideo, en: enVideo, ky: kyVideo };
    }
    return this._museumRepository.save({
      ...dto,
      banners: bannersDTO,
      videos: videosDTO,
      service_items,
      status: MuseumStatuses.active,
    });
  }

  async updateMuseum(
    id: number,
    updateMuseumDto: UpdateMuseumsDto,
    serviceItemsToAdd?: ServiceItemEntity[],
    serviceItemsToRemove?: number[],
  ): Promise<MuseumEntity> {
    const { banners, videos, ...dto } = await omitValue(updateMuseumDto, [
      'service_items_ids',
    ]);
    const data: any = { updatedAt: new Date(), ...dto };
    const museum = await this.findById(id);
    if (serviceItemsToRemove && serviceItemsToRemove.length) {
      museum.service_items = museum.service_items.filter(
        (item) => !serviceItemsToRemove.includes(item.id),
      );
    }
    if (serviceItemsToAdd && serviceItemsToAdd.length) {
      museum.service_items.push(...serviceItemsToAdd);
    }
    Object.assign(museum, data);

    if (banners) {
      const ru = await this._adminBannersRepository.findById(banners.ruId);
      if (!ru) throw new NotFoundException('Banner не найден (ru)');
      const en = await this._adminBannersRepository.findById(banners.enId);
      if (!en) throw new NotFoundException('Banner не найден (en)');
      const ky = await this._adminBannersRepository.findById(banners.kyId);
      if (!ky) throw new NotFoundException('Banner не найден (ky)');
      await Promise.all([ru, en, ky]);
      museum.banners = {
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
      museum.videos = {
        ru,
        en,
        ky,
      };
    } else {
      museum.videos = null;
    }

    await this._museumRepository.save(museum);

    return this.findById(id);
  }

  async listMuseum(
    skip: number,
    take: number,
    museum_type: MuseumTypes,
  ): Promise<ListMuseumsResponseDto> {
    const [museum, amount] = await this._museumRepository.findAndCount({
      skip,
      take,
      where: { museum_type },
      relations: ['service_items'],
      order: { createdAt: 'DESC' },
    });
    return {
      amount,
      items: museum,
    };
  }

  async findById(id: number): Promise<MuseumEntity> {
    return this._museumRepository.findOne({
      where: {
        id,
      },
      relations: ['service_items'],
    });
  }

  async hardDeleteMuseum(id: string): Promise<void> {
    await this._museumRepository.delete(id);
  }

  async find() {
    return await this._museumRepository.find();
  }
}
