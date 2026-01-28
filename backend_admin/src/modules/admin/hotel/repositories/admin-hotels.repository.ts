import { Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { HotelEntity, ServiceItemEntity } from '@src/entities';
import {
  CreateHotelsDto,
  ListHotelsResponseDto,
  UpdateHotelsDto,
} from '@src/modules/admin/hotel/dto/admin.hotel.dto';
import { HotelStatuses, HotelTypes } from '@shared/enums';
import { AdminBannersRepository } from '@modules/admin/banner/repositories';
import { AdminVideosRepository } from '@modules/admin/video/repositories';
import { BannerDTO } from '@modules/admin/banner/dto';
import { VideoDTO } from '@modules/admin/video/dto';
import { omitValue } from '@shared/utils';

@Injectable()
export class AdminHotelsRepository {
  constructor(
    @InjectRepository(HotelEntity)
    private readonly _hotelRepository: Repository<HotelEntity>,
    private readonly _adminBannersRepository: AdminBannersRepository,
    private readonly _adminVideosRepository: AdminVideosRepository,
  ) {}

  async findByTitle(title: string): Promise<HotelEntity> {
    return this._hotelRepository.findOneBy({ title: { ru: title } });
  }

  async saveHotel(
    createHotelDto: CreateHotelsDto,
    service_items: ServiceItemEntity[],
  ): Promise<HotelEntity> {
    const { banners, videos, ...dto } = createHotelDto;
    const ruBanner = await this._adminBannersRepository.findById(banners.ruId);
    if (!ruBanner) throw new NotFoundException('Banner не найден (ru)');
    const enBanner = await this._adminBannersRepository.findById(banners.enId);
    if (!enBanner) throw new NotFoundException('Banner не найден (en)');
    const kyBanner = await this._adminBannersRepository.findById(banners.kyId);
    if (!kyBanner) throw new NotFoundException('Banner не найден (ky)');
    await Promise.all([ruBanner, enBanner, kyBanner]);

    const bannersDTO: BannerDTO = { ru: ruBanner, en: enBanner, ky: kyBanner };

    let videosDTO: VideoDTO | null = null;

    if (createHotelDto.videos) {
      const ruVideo = await this._adminVideosRepository.findById(videos.ruId);
      if (!ruVideo) throw new NotFoundException('Video не найдено (ru)');
      const enVideo = await this._adminVideosRepository.findById(videos.enId);
      if (!enVideo) throw new NotFoundException('Video не найдено (en)');
      const kyVideo = await this._adminVideosRepository.findById(videos.kyId);
      if (!kyVideo) throw new NotFoundException('Video не найдено (kg)');
      await Promise.all([ruVideo, enVideo, kyVideo]);
      videosDTO = { ru: ruVideo, en: enVideo, ky: kyVideo };
    }
    return this._hotelRepository.save({
      ...dto,
      banners: bannersDTO,
      videos: videosDTO,
      service_items,
      status: HotelStatuses.active,
    });
  }

  async updateHotel(
    id: number,
    updateHotelDto: UpdateHotelsDto,
    serviceItems?: ServiceItemEntity[],
  ): Promise<HotelEntity> {
    const { banners, videos, ...dto } = await omitValue(updateHotelDto, [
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

    await this._hotelRepository.update(id, {
      ...data,
    });
    return this.findById(id);
  }

  async listHotel(
    skip: number,
    take: number,
    hotel_type: HotelTypes,
  ): Promise<ListHotelsResponseDto> {
    const [hotel, amount] = await this._hotelRepository.findAndCount({
      skip,
      take,
      where: { hotel_type },
      order: { createdAt: 'DESC' },
      relations: ['service_items'],
    });
    return {
      amount,
      items: hotel,
    };
  }

  async findById(id: number): Promise<HotelEntity> {
    return this._hotelRepository.findOne({
      where: {
        id,
      },
      relations: ['service_items'],
    });
  }

  async hardDeleteHotel(id: string): Promise<void> {
    await this._hotelRepository.delete(id);
  }

  async find() {
    return await this._hotelRepository.find();
  }
}
