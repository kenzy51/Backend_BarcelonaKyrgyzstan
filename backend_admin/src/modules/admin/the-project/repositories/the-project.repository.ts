import { InjectRepository } from '@nestjs/typeorm';
import { TheProjectEntity } from '@src/entities';
import { Repository } from 'typeorm';
import {
  CreateTheProjectDTO,
  UpdateTheProjectDTO,
} from '../dto/the-project.dto';
import { AdminBannersRepository } from '@modules/admin/banner/repositories';
import { AdminVideosRepository } from '@modules/admin/video/repositories';
import { NotFoundException } from '@nestjs/common';
import { BannerDTO } from '@modules/admin/banner/dto';
import { VideoDTO } from '@modules/admin/video/dto';

export class AdminTheProjectRepository {
  constructor(
    @InjectRepository(TheProjectEntity)
    private readonly _theProjectEntity: Repository<TheProjectEntity>,
    private readonly _adminBannersRepository: AdminBannersRepository,
    private readonly _adminVideosRepository: AdminVideosRepository,
  ) {}

  async createTheProject(createTheProjectDto: CreateTheProjectDTO) {
    const { banners, videos, ...dto } = createTheProjectDto;
    const ruBanner = await this._adminBannersRepository.findById(banners.ruId);
    if (!ruBanner) throw new NotFoundException('Banner не найден (ru)');
    const enBanner = await this._adminBannersRepository.findById(banners.enId);
    if (!enBanner) throw new NotFoundException('Banner не найден (en)');
    const kyBanner = await this._adminBannersRepository.findById(banners.kyId);
    if (!kyBanner) throw new NotFoundException('Banner не найден (ky)');
    await Promise.all([ruBanner, enBanner, kyBanner]);

    const bannersDTO: BannerDTO = { ru: ruBanner, en: enBanner, ky: kyBanner };

    let videosDTO: VideoDTO | null = null;

    if (createTheProjectDto.videos) {
      const ruVideo = await this._adminVideosRepository.findById(videos.ruId);
      if (!ruVideo) throw new NotFoundException('Video не найдено (ru)');
      const enVideo = await this._adminVideosRepository.findById(videos.enId);
      if (!enVideo) throw new NotFoundException('Video не найдено (en)');
      const kyVideo = await this._adminVideosRepository.findById(videos.kyId);
      if (!kyVideo) throw new NotFoundException('Video не найдено (kg)');
      await Promise.all([ruVideo, enVideo, kyVideo]);
      videosDTO = { ru: ruVideo, en: enVideo, ky: kyVideo };
    }
    return this._theProjectEntity.save({
      ...dto,
      banners: bannersDTO,
      videos: videosDTO,
    });
  }

  async updateTheProject(id: number, updateTheProjectDTO: UpdateTheProjectDTO) {
    const { banners, videos, ...dto } = updateTheProjectDTO;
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
    } else {
      data.videos = null;
    }
    await this._theProjectEntity.update(id, { ...data });
    return this.findById(id);
  }

  async getTheProject(id: number) {
    return this._theProjectEntity.findOne({ where: { id } });
  }

  async find() {
    return await this._theProjectEntity.find();
  }

  async findById(id: number): Promise<TheProjectEntity> {
    return this._theProjectEntity.findOneBy({ id });
  }

  async removeTheProject(entities: TheProjectEntity) {
    return this._theProjectEntity.remove(entities);
  }
}
