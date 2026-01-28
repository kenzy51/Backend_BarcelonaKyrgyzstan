import { Controller, Get, Query } from '@nestjs/common';
import {
  ApiInfoPages,
  ApiGetListInfoPagesDecorator,
} from '@modules/info-page/decorators';
import { InfoPagesService } from '@modules/info-page/services';
import {
  ListInfoPagesResponseDto,
  InfoPagesQuery,
} from '@modules/info-page/dto/info-page.dto';
import { ApiGetInfoPagesIdDecorator } from '@modules/info-page/decorators';

@Controller('/info-pages')
@ApiInfoPages()
export class InfoPagesController {
  constructor(private readonly _infoPageService: InfoPagesService) {}
  @ApiGetListInfoPagesDecorator()
  @Get()
  async listInfoPages(
    @Query() query: InfoPagesQuery,
  ): Promise<ListInfoPagesResponseDto> {
    return this._infoPageService.listInfoPages(
      query.skip,
      query.limit,
      query.info_page_type,
      query.view_type,
    );
  }

  @ApiGetInfoPagesIdDecorator()
  @Get(':id')
  async findInfoPagesById(): Promise<void> {
    return;
  }
}
