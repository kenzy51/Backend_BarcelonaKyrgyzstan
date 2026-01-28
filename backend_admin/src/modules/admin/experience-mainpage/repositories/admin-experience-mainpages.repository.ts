import { Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import {
  BannerLangRelationEntity,
  ExperienceMainpageEntity,
  VideoLangRelationEntity,
} from '@src/entities';
import {
  CreateExperienceMainpagesDto,
  ListExperienceMainpagesResponseDto,
  UpdateExperienceMainpagesDto,
} from '@src/modules/admin/experience-mainpage/dto/admin.experience-mainpage.dto';
import { AdminBannersRepository } from '@modules/admin/banner/repositories';
import { AdminVideosRepository } from '@modules/admin/video/repositories';
import { VideoExpDto } from '@shared/dto';

@Injectable()
export class AdminExperienceMainpagesRepository {
  constructor(
    @InjectRepository(ExperienceMainpageEntity)
    private readonly _experienceMainpageRepository: Repository<ExperienceMainpageEntity>,
    @InjectRepository(BannerLangRelationEntity)
    private readonly _bannerLangRelationRepository: Repository<BannerLangRelationEntity>,
    @InjectRepository(VideoLangRelationEntity)
    private readonly _videoLangRelationRepository: Repository<VideoLangRelationEntity>,
    private readonly _adminBannersRepository: AdminBannersRepository,
    private readonly _adminVideosRepository: AdminVideosRepository,
  ) {}

  async saveExperienceMainpage(
    createExperienceMainpageDto: CreateExperienceMainpagesDto,
  ): Promise<ExperienceMainpageEntity> {
    const { leftBanner, centerBanner, rightBanner } =
      await this.validateBanners(createExperienceMainpageDto);

    const videos = await this.validateVideos(
      createExperienceMainpageDto.videos,
    );
    console.log('CREATE BANNERS', [leftBanner, centerBanner, rightBanner]);
    console.log('CREATE VIDEOS', videos);
    return await this._experienceMainpageRepository.save({
      leftBanner,
      centerBanner,
      rightBanner,
      videos,
    });
  }

  async updateExperienceMainpage(
    id: number,
    updateExperienceMainpageDto: UpdateExperienceMainpagesDto,
  ): Promise<ExperienceMainpageEntity> {
    const mainPage = await this.findById(id);
    const banners = await this.validateBanners(updateExperienceMainpageDto);
    console.log('UPDTAE BANNERS', banners);
    const videos = await this.validateVideos(
      updateExperienceMainpageDto.videos,
    );
    console.log('UPDATE VIDEOS', videos);
    const bannerRelationIds = [];
    const videoRelationDeleteListIds = [];
    for (const key in banners) {
      bannerRelationIds.push(mainPage[key].id);
    }
    videoRelationDeleteListIds.push(mainPage.videos.id);
    await this._experienceMainpageRepository.save({
      id,
      ...banners,
      videos,
    });
    const bannerRelationDeletePromise = bannerRelationIds.map(
      async (id) => await this._bannerLangRelationRepository.delete(id),
    );
    const videoRelationDeletePromise = videoRelationDeleteListIds.map(
      async (id) => await this._videoLangRelationRepository.delete(id),
    );
    console.log(bannerRelationIds, videoRelationDeleteListIds);
    await Promise.all(
      bannerRelationDeletePromise.concat(videoRelationDeletePromise),
    );
    return this.findById(id);
  }

  async listExperienceMainpage(
    skip: number,
    take: number,
  ): Promise<ListExperienceMainpagesResponseDto> {
    const [experienceMainpage, amount] =
      await this._experienceMainpageRepository.findAndCount({
        skip,
        take,
        order: { createdAt: 'DESC' },
      });
    return {
      amount,
      items: experienceMainpage,
    };
  }

  async findById(id: number): Promise<ExperienceMainpageEntity> {
    return this._experienceMainpageRepository.findOneBy({ id });
  }

  async hardDeleteExperienceMainpage(id: number): Promise<void> {
    const mainPage = await this.findById(id);
    const { videos, leftBanner, centerBanner, rightBanner } = mainPage;
    const del = await this._experienceMainpageRepository.delete(id);
    await this._videoLangRelationRepository.delete(videos.id);
    await this._bannerLangRelationRepository.delete(leftBanner.id);
    await this._bannerLangRelationRepository.delete(centerBanner.id);
    await this._bannerLangRelationRepository.delete(rightBanner.id);
    console.log(del);
  }

  async find() {
    return await this._experienceMainpageRepository.find();
  }

  private async validateVideos(
    videos: VideoExpDto,
  ): Promise<VideoLangRelationEntity> {
    const { ruId, enId, kyId } = videos;
    const ru = await this._adminVideosRepository.findById(ruId);
    if (!ru) throw new NotFoundException('Video не найдено (ru)');
    const en = await this._adminVideosRepository.findById(enId);
    if (!en) throw new NotFoundException('Video не найдено (en)');
    const ky = await this._adminVideosRepository.findById(kyId);
    if (!ky) throw new NotFoundException('Video не найдено (kg)');
    return {
      ru,
      en,
      ky,
    } as VideoLangRelationEntity;
  }

  private async validateBanners(
    dto: CreateExperienceMainpagesDto | UpdateExperienceMainpagesDto,
  ): Promise<{
    leftBanner: BannerLangRelationEntity;
    centerBanner: BannerLangRelationEntity;
    rightBanner: BannerLangRelationEntity;
  }> {
    const bannersName = ['leftBanner', 'centerBanner', 'rightBanner'];
    const promiseBanners: Promise<BannerLangRelationEntity>[] = bannersName.map(
      async (el) => {
        if (dto[el]) {
          const { ruId, enId, kyId } = dto[el];
          const ru = await this._adminBannersRepository.findById(ruId);
          if (!ru) throw new NotFoundException(`Banner не найден (${el}.ru)`);
          const en = await this._adminBannersRepository.findById(enId);
          if (!en) throw new NotFoundException(`Banner не найден (${el}.en)`);
          const ky = await this._adminBannersRepository.findById(kyId);
          if (!ky) throw new NotFoundException(`Banner не найден (${el}.ky)`);
          return { ru, en, ky } as BannerLangRelationEntity;
        }
      },
    );
    const [leftBanner, centerBanner, rightBanner] =
      await Promise.all(promiseBanners);
    return { leftBanner, centerBanner, rightBanner };
  }
}
