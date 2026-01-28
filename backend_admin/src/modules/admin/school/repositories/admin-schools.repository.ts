import { Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { SchoolEntity, ServiceItemEntity } from '@src/entities';
import {
  CreateSchoolsDto,
  ListSchoolsResponseDto,
  UpdateSchoolsDto,
} from '@src/modules/admin/school/dto/admin.school.dto';
import { SchoolStatuses, SchoolTypes } from '@shared/enums';
import { AdminBannersRepository } from '@modules/admin/banner/repositories';
import { AdminVideosRepository } from '@modules/admin/video/repositories';
import { BannerDTO } from '@modules/admin/banner/dto';
import { VideoDTO } from '@modules/admin/video/dto';

@Injectable()
export class AdminSchoolsRepository {
  constructor(
    @InjectRepository(SchoolEntity)
    private readonly _schoolRepository: Repository<SchoolEntity>,
    private readonly _adminBannersRepository: AdminBannersRepository,
    private readonly _adminVideosRepository: AdminVideosRepository,
  ) {}

  async findByTitle(title: string): Promise<SchoolEntity> {
    return this._schoolRepository.findOneBy({ title: { ru: title } });
  }

  async saveSchool(
    createSchoolDto: CreateSchoolsDto,
    service_items: ServiceItemEntity[],
  ): Promise<SchoolEntity> {
    const { banners, videos, ...dto } = createSchoolDto;
    const ruBanner = await this._adminBannersRepository.findById(banners.ruId);
    if (!ruBanner) throw new NotFoundException('Banner не найден (ru)');
    const enBanner = await this._adminBannersRepository.findById(banners.enId);
    if (!enBanner) throw new NotFoundException('Banner не найден (en)');
    const kyBanner = await this._adminBannersRepository.findById(banners.kyId);
    if (!kyBanner) throw new NotFoundException('Banner не найден (ky)');
    await Promise.all([ruBanner, enBanner, kyBanner]);

    const bannersDTO: BannerDTO = { ru: ruBanner, en: enBanner, ky: kyBanner };

    let videosDTO: VideoDTO | null = null;

    if (createSchoolDto.videos) {
      const ruVideo = await this._adminVideosRepository.findById(videos.ruId);
      if (!ruVideo) throw new NotFoundException('Video не найдено (ru)');
      const enVideo = await this._adminVideosRepository.findById(videos.enId);
      if (!enVideo) throw new NotFoundException('Video не найдено (en)');
      const kyVideo = await this._adminVideosRepository.findById(videos.kyId);
      if (!kyVideo) throw new NotFoundException('Video не найдено (kg)');
      await Promise.all([ruVideo, enVideo, kyVideo]);
      videosDTO = { ru: ruVideo, en: enVideo, ky: kyVideo };
    }
    return this._schoolRepository.save({
      ...dto,
      banners: bannersDTO,
      videos: videosDTO,
      service_items,
      status: SchoolStatuses.active,
    });
  }

  async updateSchool(
    id: number,
    updateSchoolDto: UpdateSchoolsDto,
  ): Promise<SchoolEntity> {
    const { banners, videos, ...dto } = updateSchoolDto;
    const data: any = { updatedAt: new Date(), ...dto };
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
    await this._schoolRepository.update(id, {
      ...data,
    });
    return this.findById(id);
  }

  async listSchool(
    skip: number,
    take: number,
    school_type: SchoolTypes,
  ): Promise<ListSchoolsResponseDto> {
    const [school, amount] = await this._schoolRepository.findAndCount({
      skip,
      take,
      where: { school_type },
      order: { createdAt: 'DESC' },
      relations: ['service_items'],
    });
    return {
      amount,
      items: school,
    };
  }

  async findById(id: number): Promise<SchoolEntity> {
    return this._schoolRepository.findOne({
      where: {
        id,
      },
      relations: ['service_items'],
    });
  }

  async hardDeleteSchool(id: string): Promise<void> {
    await this._schoolRepository.delete(id);
  }

  async find() {
    return await this._schoolRepository.find();
  }
}
