import { Controller, Get, Query } from '@nestjs/common';
import {
  ApiNews,
  ApiGetListNewsDecorator,
  ApiGetNewsIdDecorator,
} from '@src/modules/news/decorators';
import { NewsService } from '@src/modules/news/services';
import { ListNewsResponseDto, NewsQuery } from '@src/modules/news/dto';

@Controller('news')
@ApiNews()
export class NewsController {
  constructor(private readonly _newsService: NewsService) {}

  @ApiGetListNewsDecorator()
  @Get()
  public async listNews(
    @Query() query: NewsQuery,
  ): Promise<ListNewsResponseDto> {
    return this._newsService.listNews(query.news_type, query.skip, query.limit);
  }

  @ApiGetNewsIdDecorator()
  @Get(':id')
  async findNewsById(): Promise<void> {
    return;
  }
}
