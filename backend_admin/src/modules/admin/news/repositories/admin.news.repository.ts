import { Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { NewsEntity } from '@src/entities';
import {
  CreateNewsDto,
  ListNewsResponseDto,
  UpdateNewsDto,
} from '@src/modules/admin/news/dto/admin.news.dto';
import { NewsStatuses, NewsTypes } from '@shared/enums';
import { AdminBannersRepository } from '@modules/admin/banner/repositories';
import { AdminVideosRepository } from '@modules/admin/video/repositories';
import { BannerDTO } from '@modules/admin/banner/dto';
import { VideoDTO } from '@modules/admin/video/dto';

@Injectable()
export class AdminNewsRepository {
  constructor(
    @InjectRepository(NewsEntity)
    private readonly _newsRepository: Repository<NewsEntity>,
    private readonly _adminBannersRepository: AdminBannersRepository,
    private readonly _adminVideosRepository: AdminVideosRepository,
  ) {}

  async saveNews(createNewsDto: CreateNewsDto): Promise<NewsEntity> {
    const { banners, videos, newsDate, ...dto } = createNewsDto;
    let bannersDTO: BannerDTO;
    if (banners) {
      const ruBanner = await this._adminBannersRepository.findById(
        banners.ruId,
      );
      if (!ruBanner) throw new NotFoundException('Banner не найден (ru)');
      const enBanner = await this._adminBannersRepository.findById(
        banners.enId,
      );
      if (!enBanner) throw new NotFoundException('Banner не найден (en)');
      const kyBanner = await this._adminBannersRepository.findById(
        banners.kyId,
      );
      if (!kyBanner) throw new NotFoundException('Banner не найден (ky)');
      await Promise.all([ruBanner, enBanner, kyBanner]);

      bannersDTO = { ru: ruBanner, en: enBanner, ky: kyBanner };
    }

    let videosDTO: VideoDTO;
    if (videos) {
      const ruVideo = await this._adminVideosRepository.findById(videos.ruId);
      if (!ruVideo) throw new NotFoundException('Video не найдено (ru)');
      const enVideo = await this._adminVideosRepository.findById(videos.enId);
      if (!enVideo) throw new NotFoundException('Video не найдено (en)');
      const kyVideo = await this._adminVideosRepository.findById(videos.kyId);
      if (!kyVideo) throw new NotFoundException('Video не найдено (kg)');
      await Promise.all([ruVideo, enVideo, kyVideo]);
      videosDTO = { ru: ruVideo, en: enVideo, ky: kyVideo };
    }

    const date = newsDate ? new Date(newsDate) : new Date();
    return this._newsRepository.save({
      ...dto,
      banners: bannersDTO,
      videos: videosDTO,
      status: NewsStatuses.active,
      newsDate: date,
    });
  }

  async updateNews(
    id: string,
    updateNewsDto: UpdateNewsDto,
  ): Promise<NewsEntity> {
    const { banners, videos, ...dto } = updateNewsDto;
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
    } else {
      data.banners = null;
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

    await this._newsRepository.update(id, {
      ...data,
    });
    return this.findById(id);
  }

  async listNews(
    skip: number,
    take: number,
    status?: NewsStatuses,
    news_type?: NewsTypes,
    title?: string,
  ): Promise<ListNewsResponseDto> {
    const builder = this._newsRepository.createQueryBuilder('news');

    if (title) {
      const regex = new RegExp(
        title.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&'),
        'i',
      );
      builder.andWhere("LOWER(news.title ->> 'ru') ~ :regex", {
        regex: regex.source.toLowerCase(),
      });
    }
    if (news_type) {
      builder.andWhere({ news_type });
    }
    const [news, amount] = await builder
      .andWhere({ status })
      .skip(skip)
      .take(take)
      .orderBy('news.createdAt', 'DESC')
      .getManyAndCount();
    return {
      amount,
      items: news,
    };
  }

  async findById(id: string): Promise<NewsEntity> {
    return this._newsRepository.findOneBy({ id });
  }

  async findByTitle(title: string): Promise<NewsEntity> {
    return this._newsRepository.findOneBy({ title: { ru: title } });
  }

  async archiveNews(id: string): Promise<NewsEntity> {
    await this._newsRepository.update(id, {
      status: NewsStatuses.archieved,
      updatedAt: new Date(),
    });
    return this.findById(id);
  }

  async activeNews(id: string): Promise<NewsEntity> {
    await this._newsRepository.update(id, {
      status: NewsStatuses.active,
      updatedAt: new Date(),
    });
    return this.findById(id);
  }

  async deleteNews(id: string): Promise<NewsEntity> {
    await this._newsRepository.update(id, {
      status: NewsStatuses.deleted,
      updatedAt: new Date(),
    });
    return this.findById(id);
  }

  async hardDeleteNews(id: string): Promise<void> {
    await this._newsRepository.delete(id);
  }
}
