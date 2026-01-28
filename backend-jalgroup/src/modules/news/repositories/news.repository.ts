import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { NewsEntity } from '@src/entities';
import { ListNewsResponseDto } from '@src/modules/news/dto';
import { NewsStatuses, NewsTypes } from '@shared/enums';

@Injectable()
export class NewsRepository {
  constructor(
    @InjectRepository(NewsEntity)
    private readonly _newsRepository: Repository<NewsEntity>,
  ) {}

  async listNews(
    skip: number,
    take: number,
    news_type?: NewsTypes,
  ): Promise<ListNewsResponseDto> {
    const [news, amount] = await this._newsRepository.findAndCount({
      skip,
      take,
      where: { status: NewsStatuses.active, news_type },
      order: {
        newsDate: 'DESC',
      },
    });
    return {
      amount,
      items: news,
    };
  }

  async findById(id: string): Promise<NewsEntity | null> {
    return this._newsRepository.findOneBy({ id });
  }
}
