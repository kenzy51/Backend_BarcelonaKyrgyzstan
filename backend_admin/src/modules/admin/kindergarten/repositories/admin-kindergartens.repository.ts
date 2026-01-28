import { Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { KindergartenEntity } from '@src/entities';
import {
  CreateKindergartensDto,
  ListKindergartensResponseDto,
  UpdateKindergartensDto,
} from '@src/modules/admin/kindergarten/dto/admin.kindergarten.dto';
import { KindergartenStatuses, KindergartenTypes } from '@shared/enums';
import { AdminBannersRepository } from '@modules/admin/banner/repositories';
import { AdminVideosRepository } from '@modules/admin/video/repositories';
import { BannerDTO } from '@modules/admin/banner/dto';
import { VideoDTO } from '@modules/admin/video/dto';
import { omitValue } from '@shared/utils';

@Injectable()
export class AdminKindergartensRepository {
  constructor(
    @InjectRepository(KindergartenEntity)
    private readonly _kindergartenRepository: Repository<KindergartenEntity>,
    private readonly _adminBannersRepository: AdminBannersRepository,
    private readonly _adminVideosRepository: AdminVideosRepository,
  ) {}

  async findByTitle(title: string): Promise<KindergartenEntity> {
    return this._kindergartenRepository.findOneBy({ title: { ru: title } });
  }

  async saveKindergarten(
    createKindergartenDto: CreateKindergartensDto,
  ): Promise<KindergartenEntity> {
    const { banners, videos, ...dto } = createKindergartenDto;
    const ruBanner = await this._adminBannersRepository.findById(banners.ruId);
    if (!ruBanner) throw new NotFoundException('Banner не найден (ru)');
    const enBanner = await this._adminBannersRepository.findById(banners.enId);
    if (!enBanner) throw new NotFoundException('Banner не найден (en)');
    const kyBanner = await this._adminBannersRepository.findById(banners.kyId);
    if (!kyBanner) throw new NotFoundException('Banner не найден (ky)');
    await Promise.all([ruBanner, enBanner, kyBanner]);

    const bannersDTO: BannerDTO = { ru: ruBanner, en: enBanner, ky: kyBanner };

    let videosDTO: VideoDTO | null = null;

    if (createKindergartenDto.videos) {
      const ruVideo = await this._adminVideosRepository.findById(videos.ruId);
      if (!ruVideo) throw new NotFoundException('Video не найдено (ru)');
      const enVideo = await this._adminVideosRepository.findById(videos.enId);
      if (!enVideo) throw new NotFoundException('Video не найдено (en)');
      const kyVideo = await this._adminVideosRepository.findById(videos.kyId);
      if (!kyVideo) throw new NotFoundException('Video не найдено (kg)');
      await Promise.all([ruVideo, enVideo, kyVideo]);
      videosDTO = { ru: ruVideo, en: enVideo, ky: kyVideo };
    }
    return this._kindergartenRepository.save({
      ...dto,
      banners: bannersDTO,
      videos: videosDTO,
      status: KindergartenStatuses.active,
    });
  }

  async updateKindergarten(
    id: number,
    updateKindergartenDto: UpdateKindergartensDto,
  ): Promise<KindergartenEntity> {
    const { banners, videos, ...dto } = await omitValue(updateKindergartenDto, [
      'service_items_ids',
    ]);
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

    await this._kindergartenRepository.update(id, {
      ...data,
    });
    return this.findById(id);
  }

  async listKindergarten(
    skip: number,
    take: number,
    kindergarten_type: KindergartenTypes,
  ): Promise<ListKindergartensResponseDto> {
    const [kindergarten, amount] =
      await this._kindergartenRepository.findAndCount({
        skip,
        take,
        order: { createdAt: 'DESC' },
        where: { kindergarten_type },
      });
    return {
      amount,
      items: kindergarten,
    };
  }

  async findById(id: number): Promise<KindergartenEntity> {
    return this._kindergartenRepository.findOneBy({ id });
  }

  async hardDeleteKindergarten(id: string): Promise<void> {
    await this._kindergartenRepository.delete(id);
  }

  async find() {
    return await this._kindergartenRepository.find();
  }
}
