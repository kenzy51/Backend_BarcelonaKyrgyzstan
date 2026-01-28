import { BadRequestException, Injectable } from '@nestjs/common';
import {
  StatusNewsDto,
  CreateNewsDto,
  ListNewsResponseDto,
  UpdateNewsDto,
} from '@src/modules/admin/news/dto/admin.news.dto';
import { AdminNewsRepository } from '@src/modules/admin/news/repositories';
import { NewsEntity } from '@src/entities';
import { NewsStatuses, NewsTypes } from '@shared/enums';
import { MinioSevrice } from '@src/modules/core/minio/minio.service';

@Injectable()
export class AdminNewsService {
  constructor(
    private readonly _adminNewsRepository: AdminNewsRepository,
    private readonly _adminMinioService: MinioSevrice,
  ) {}

  async createNews(createNewsDto: CreateNewsDto): Promise<NewsEntity> {
    const news = await this._adminNewsRepository.findByTitle(
      createNewsDto.title.ru,
    );
    if (news)
      throw new BadRequestException('News с таким title уже существует.');
    return this._adminNewsRepository.saveNews(createNewsDto);
  }

  async updateNews(
    updateNewsDto: UpdateNewsDto,
    id: string,
  ): Promise<NewsEntity> {
    const news = await this._adminNewsRepository.findById(id);
    const updateNews = await this._adminNewsRepository.updateNews(
      id,
      updateNewsDto,
    );
    if (updateNewsDto.images) {
      const diff = news.images.filter(
        (item) => !updateNewsDto.images.includes(item),
      );
      await this._adminMinioService.deleteFilesByLink(diff);
    }
    return updateNews;
  }

  async listNews(
    status: NewsStatuses = NewsStatuses.active,
    type: NewsTypes,
    skip: number = 0,
    take: number = 10,
    title?: string,
  ): Promise<ListNewsResponseDto> {
    return this._adminNewsRepository.listNews(skip, take, status, type, title);
  }

  async archiveNews(archiveNewsDto: StatusNewsDto): Promise<NewsEntity[]> {
    const { ids } = archiveNewsDto;
    return await Promise.all(
      ids.map(async (id) => {
        return await this._adminNewsRepository.archiveNews(id);
      }),
    );
  }

  async activeNews(activeNewsDto: StatusNewsDto): Promise<NewsEntity[]> {
    const { ids } = activeNewsDto;
    return await Promise.all(
      ids.map(async (id) => {
        return await this._adminNewsRepository.activeNews(id);
      }),
    );
  }

  async deleteNews(deleteNewsDto: StatusNewsDto): Promise<NewsEntity[]> {
    const { ids } = deleteNewsDto;
    return await Promise.all(
      ids.map(async (id) => {
        return await this._adminNewsRepository.deleteNews(id);
      }),
    );
  }

  async hardDeleteNews(id: string): Promise<void> {
    const museum = await this._adminNewsRepository.findById(id);
    await this._adminNewsRepository.hardDeleteNews(id);
    await this._adminMinioService.deleteFilesByLink(museum.images);
  }
}
