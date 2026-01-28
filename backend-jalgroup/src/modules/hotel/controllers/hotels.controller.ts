import { Controller, Get, Query } from '@nestjs/common';
import {
  ApiHotels,
  ApiGetListHotelsDecorator,
} from '@modules/hotel/decorators';
import { HotelsService } from '@modules/hotel/services';
import {
  ListHotelsResponseDto,
  HotelsQuery,
} from '@modules/hotel/dto/hotel.dto';
import { ApiGetHotelsIdDecorator } from '@modules/hotel/decorators';

@Controller('/hotels')
@ApiHotels()
export class HotelsController {
  constructor(private readonly _hotelService: HotelsService) {}
  @ApiGetListHotelsDecorator()
  @Get()
  async listHotels(
    @Query() query: HotelsQuery,
  ): Promise<ListHotelsResponseDto> {
    return this._hotelService.listHotels(
      query.skip,
      query.limit,
      query.hotel_type,
    );
  }

  @ApiGetHotelsIdDecorator()
  @Get(':id')
  async findHotelsById(): Promise<void> {
    return;
  }
}
