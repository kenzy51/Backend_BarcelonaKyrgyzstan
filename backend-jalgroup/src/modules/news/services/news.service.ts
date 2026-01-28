import { Injectable } from '@nestjs/common';
import { ListNewsResponseDto } from '@src/modules/news/dto';
import { NewsRepository } from '@src/modules/news/repositories';
import { NewsTypes } from '@shared/enums';

@Injectable()
export class NewsService {
  constructor(private readonly _newsRepository: NewsRepository) {}

  async listNews(
    type?: NewsTypes,
    skip = 0,
    take = 10,
  ): Promise<ListNewsResponseDto> {
    return this._newsRepository.listNews(skip, take, type);
  }
}
