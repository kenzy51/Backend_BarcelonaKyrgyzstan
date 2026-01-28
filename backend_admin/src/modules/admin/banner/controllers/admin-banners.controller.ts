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
  ApiAdminBanners,
  ApiGetListBannersDecorator,
  ApiGetBannerIdDecorator,
  ApiPostCreateBannersDecorator,
  ApiPutUpdateBannersDecorator,
  ApiDeleteHardBannerDecorator,
} from '@modules/admin/banner/decorators';
import { AdminBannersService } from '@modules/admin/banner/services';
import {
  CreateBannersDto,
  ListBannersResponseDto,
  BannersQuery,
  UpdateBannersDto,
} from '@modules/admin/banner/dto/admin.banner.dto';
import { BannerEntity } from '@src/entities';

@Controller('admin/banners')
@ApiAdminBanners()
export class AdminBannersController {
  constructor(private readonly _bannerService: AdminBannersService) {}

  @ApiPostCreateBannersDecorator()
  @Post()
  async createBanners(
    @Body() createBannersDto: CreateBannersDto,
  ): Promise<BannerEntity> {
    return this._bannerService.createBanners(createBannersDto);
  }

  @ApiPutUpdateBannersDecorator()
  @Put(':id')
  async updateBanners(
    @Body() updateBannersDto: UpdateBannersDto,
    @Param('id') id: number,
  ): Promise<BannerEntity> {
    return this._bannerService.updateBanners(updateBannersDto, id);
  }

  @ApiGetListBannersDecorator()
  @Get()
  async listBanners(
    @Query() query: BannersQuery,
  ): Promise<ListBannersResponseDto> {
    return this._bannerService.listBanners(
      query.skip,
      query.limit,
      query.banner_type,
    );
  }

  @ApiGetBannerIdDecorator()
  @Get(':id')
  async findProjectsById(): Promise<void> {}

  @ApiDeleteHardBannerDecorator()
  @Delete('/delete/:id')
  async hardDeleteBanner(@Param('id') id: string): Promise<void> {
    return this._bannerService.hardDeleteBanner(id);
  }
}
