import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import {
  ApiAdminNews,
  ApiDeleteHardNewsDecorator,
  ApiGetListNewsDecorator,
  ApiGetNewsIdDecorator,
  ApiPostCreateNewsDecorator,
  ApiPutActiveNewsDecorator,
  ApiPutArchiveNewsDecorator,
  ApiPutDeleteNewsDecorator,
  ApiPutUpdateNewsDecorator,
} from '@src/modules/admin/news/decorators';
import { AdminNewsService } from '@src/modules/admin/news/services';
import {
  StatusNewsDto,
  CreateNewsDto,
  ListNewsResponseDto,
  NewsQuery,
  UpdateNewsDto,
} from '@src/modules/admin/news/dto/admin.news.dto';
import { NewsEntity } from '@src/entities';

@Controller('admin/news')
@ApiAdminNews()
export class AdminNewsController {
  constructor(private readonly _newsService: AdminNewsService) {}

  @ApiPostCreateNewsDecorator()
  @Post()
  async createNews(@Body() createNewsDto: CreateNewsDto): Promise<NewsEntity> {
    return this._newsService.createNews(createNewsDto);
  }

  @ApiPutUpdateNewsDecorator()
  @Put(':id')
  async updateNews(
    @Body() updateNewsDto: UpdateNewsDto,
    @Param('id') id: string,
  ): Promise<NewsEntity> {
    return this._newsService.updateNews(updateNewsDto, id);
  }

  @ApiGetListNewsDecorator()
  @Get()
  async listNews(@Query() query: NewsQuery): Promise<ListNewsResponseDto> {
    return this._newsService.listNews(
      query.status,
      query.news_type,
      query.skip,
      query.limit,
      query.title,
    );
  }

  @ApiGetNewsIdDecorator()
  @Get(':id')
  async findNewsById(): Promise<void> {}

  @ApiPutArchiveNewsDecorator()
  @Patch('/archive')
  async archiveNews(
    @Body() archiveNewsDto: StatusNewsDto,
  ): Promise<NewsEntity[]> {
    return this._newsService.archiveNews(archiveNewsDto);
  }

  @ApiPutActiveNewsDecorator()
  @Patch('/active')
  async activeNews(
    @Body() activeNewsDto: StatusNewsDto,
  ): Promise<NewsEntity[]> {
    return this._newsService.activeNews(activeNewsDto);
  }

  @ApiPutDeleteNewsDecorator()
  @Patch('/delete')
  async deleteNews(
    @Body() deleteNewsDto: StatusNewsDto,
  ): Promise<NewsEntity[]> {
    return this._newsService.deleteNews(deleteNewsDto);
  }

  @ApiDeleteHardNewsDecorator()
  @Delete('/delete/:id')
  async hardDeleteNews(@Param('id') id: string): Promise<void> {
    return this._newsService.hardDeleteNews(id);
  }
}
