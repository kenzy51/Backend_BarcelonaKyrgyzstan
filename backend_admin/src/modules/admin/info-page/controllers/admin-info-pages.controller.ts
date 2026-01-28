import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import {
  ApiAdminInfoPages,
  ApiGetListInfoPagesDecorator,
  ApiGetInfoPageIdDecorator,
  ApiPostCreateInfoPagesDecorator,
  ApiPutUpdateInfoPagesDecorator,
  ApiDeleteHardInfoPageDecorator,
} from '@modules/admin/info-page/decorators';
import { AdminInfoPagesService } from '@modules/admin/info-page/services';
import {
  CreateInfoPagesDto,
  ListInfoPagesResponseDto,
  InfoPagesQuery,
  UpdateInfoPagesDto,
} from '@modules/admin/info-page/dto/admin.info-page.dto';
import { InfoPageEntity } from '@src/entities';

@Controller('admin/info-pages')
@ApiAdminInfoPages()
export class AdminInfoPagesController {
  constructor(private readonly _infoPageService: AdminInfoPagesService) {}

  @ApiPostCreateInfoPagesDecorator()
  @Post()
  async createInfoPages(
    @Body() createInfoPagesDto: CreateInfoPagesDto,
  ): Promise<InfoPageEntity> {
    return this._infoPageService.createInfoPages(createInfoPagesDto);
  }

  @ApiPutUpdateInfoPagesDecorator()
  @Put(':id')
  async updateInfoPages(
    @Body() updateInfoPagesDto: UpdateInfoPagesDto,
    @Param('id') id: number,
  ): Promise<InfoPageEntity> {
    return this._infoPageService.updateInfoPages(updateInfoPagesDto, id);
  }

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
      query.title,
    );
  }

  @ApiGetInfoPageIdDecorator()
  @Get(':id')
  async findProjectsById(): Promise<void> {}

  @ApiDeleteHardInfoPageDecorator()
  @Delete('/delete/:id')
  async hardDeleteInfoPage(@Param('id') id: string): Promise<void> {
    return this._infoPageService.hardDeleteInfoPage(id);
  }
}
