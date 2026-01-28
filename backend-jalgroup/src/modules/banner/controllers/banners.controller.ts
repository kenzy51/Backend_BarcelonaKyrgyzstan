import { Controller, Get, Query } from '@nestjs/common';
import {
  ApiBanners,
  ApiGetListBannersDecorator,
} from '@modules/banner/decorators';
import { BannersService } from '@modules/banner/services';
import {
  ListBannersResponseDto,
  BannersQuery,
} from '@modules/banner/dto/banner.dto';
import { ApiGetBannersIdDecorator } from '@modules/banner/decorators';

@Controller('/banners')
@ApiBanners()
export class BannersController {
  constructor(private readonly _bannerService: BannersService) {}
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

  @ApiGetBannersIdDecorator()
  @Get(':id')
  async findBannersById(): Promise<void> {
    return;
  }
}
