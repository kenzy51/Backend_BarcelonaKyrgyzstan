import { Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { ClinicEntity, ServiceItemEntity } from '@src/entities';
import {
  CreateClinicsDto,
  ListClinicsResponseDto,
  UpdateClinicsDto,
} from '@src/modules/admin/clinic/dto/admin.clinic.dto';
import { AdminBannersRepository } from '@modules/admin/banner/repositories';
import { AdminVideosRepository } from '@modules/admin/video/repositories';
import { BannerDTO } from '@modules/admin/banner/dto';
import { VideoDTO } from '@modules/admin/video/dto';
import { omitValue } from '@shared/utils';

@Injectable()
export class AdminClinicsRepository {
  constructor(
    @InjectRepository(ClinicEntity)
    private readonly _clinicRepository: Repository<ClinicEntity>,
    @InjectRepository(ServiceItemEntity)
    private readonly _serviceItemRepository: Repository<ServiceItemEntity>,
    private readonly _adminBannersRepository: AdminBannersRepository,
    private readonly _adminVideosRepository: AdminVideosRepository,
  ) {}

  async findByTitle(title: string): Promise<ClinicEntity> {
    return this._clinicRepository.findOneBy({ title: { ru: title } });
  }

  async saveClinic(
    createClinicDto: CreateClinicsDto,
    service_items: ServiceItemEntity[],
  ): Promise<ClinicEntity> {
    const { banners, videos, ...dto } = createClinicDto;
    const ruBanner = await this._adminBannersRepository.findById(banners.ruId);
    if (!ruBanner) throw new NotFoundException('Banner не найден (ru)');
    const enBanner = await this._adminBannersRepository.findById(banners.enId);
    if (!enBanner) throw new NotFoundException('Banner не найден (en)');
    const kyBanner = await this._adminBannersRepository.findById(banners.kyId);
    if (!kyBanner) throw new NotFoundException('Banner не найден (ky)');
    await Promise.all([ruBanner, enBanner, kyBanner]);

    const bannersDTO: BannerDTO = { ru: ruBanner, en: enBanner, ky: kyBanner };

    let videosDTO: VideoDTO | null = null;

    if (createClinicDto.videos) {
      const ruVideo = await this._adminVideosRepository.findById(videos.ruId);
      if (!ruVideo) throw new NotFoundException('Video не найдено (ru)');
      const enVideo = await this._adminVideosRepository.findById(videos.enId);
      if (!enVideo) throw new NotFoundException('Video не найдено (en)');
      const kyVideo = await this._adminVideosRepository.findById(videos.kyId);
      if (!kyVideo) throw new NotFoundException('Video не найдено (kg)');
      await Promise.all([ruVideo, enVideo, kyVideo]);
      videosDTO = { ru: ruVideo, en: enVideo, ky: kyVideo };
    }
    return this._clinicRepository.save({
      ...dto,
      banners: bannersDTO,
      videos: videosDTO,
      service_items,
    });
  }

  async updateClinic(
    id: number,
    updateClinicDto: UpdateClinicsDto,
    serviceItemsToAdd?: ServiceItemEntity[],
    serviceItemsToRemove?: number[],
  ): Promise<ClinicEntity> {
    const { banners, videos, ...dto } = await omitValue(updateClinicDto, [
      'service_items_ids',
    ]);
    const data: any = { updatedAt: new Date(), ...dto };
    const clinic = await this.findById(id);
    if (serviceItemsToRemove && serviceItemsToRemove.length) {
      clinic.service_items = clinic.service_items.filter(
        (item) => !serviceItemsToRemove.includes(item.id),
      );
    }
    if (serviceItemsToAdd && serviceItemsToAdd.length) {
      clinic.service_items.push(...serviceItemsToAdd);
    }
    Object.assign(clinic, data);

    if (banners) {
      const ru = await this._adminBannersRepository.findById(banners.ruId);
      if (!ru) throw new NotFoundException('Banner не найден (ru)');
      const en = await this._adminBannersRepository.findById(banners.enId);
      if (!en) throw new NotFoundException('Banner не найден (en)');
      const ky = await this._adminBannersRepository.findById(banners.kyId);
      if (!ky) throw new NotFoundException('Banner не найден (ky)');
      await Promise.all([ru, en, ky]);
      clinic.banners = {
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
      clinic.videos = {
        ru,
        en,
        ky,
      };
    } else {
      clinic.videos = null;
    }

    await this._clinicRepository.save(clinic);

    return this.findById(id);
  }

  async listClinic(
    skip: number,
    take: number,
  ): Promise<ListClinicsResponseDto> {
    const [clinic, amount] = await this._clinicRepository.findAndCount({
      skip,
      take,
      relations: ['service_items'],
      order: { createdAt: 'DESC' },
    });
    return {
      amount,
      items: clinic,
    };
  }

  async findById(id: number): Promise<ClinicEntity> {
    return this._clinicRepository.findOne({
      where: {
        id,
      },
      relations: ['service_items'],
    });
  }

  async hardDeleteClinic(id: string): Promise<void> {
    await this._clinicRepository.delete(id);
  }

  async find() {
    return await this._clinicRepository.find();
  }
}
