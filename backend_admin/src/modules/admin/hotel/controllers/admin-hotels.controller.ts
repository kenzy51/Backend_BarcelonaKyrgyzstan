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
  ApiAdminHotels,
  ApiGetListHotelsDecorator,
  ApiGetHotelIdDecorator,
  ApiPostCreateHotelsDecorator,
  ApiPutUpdateHotelsDecorator,
  ApiDeleteHardHotelDecorator,
} from '@modules/admin/hotel/decorators';
import { AdminHotelsService } from '@modules/admin/hotel/services';
import {
  CreateHotelsDto,
  ListHotelsResponseDto,
  HotelsQuery,
  UpdateHotelsDto,
} from '@modules/admin/hotel/dto/admin.hotel.dto';
import { HotelEntity } from '@src/entities';

@Controller('admin/hotels')
@ApiAdminHotels()
export class AdminHotelsController {
  constructor(private readonly _hotelService: AdminHotelsService) {}

  @ApiPostCreateHotelsDecorator()
  @Post()
  async createHotels(
    @Body() createHotelsDto: CreateHotelsDto,
  ): Promise<HotelEntity> {
    return this._hotelService.createHotels(createHotelsDto);
  }

  @ApiPutUpdateHotelsDecorator()
  @Put(':id')
  async updateHotels(
    @Body() updateHotelsDto: UpdateHotelsDto,
    @Param('id') id: number,
  ): Promise<HotelEntity> {
    return this._hotelService.updateHotels(updateHotelsDto, id);
  }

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

  @ApiGetHotelIdDecorator()
  @Get(':id')
  async findProjectsById(): Promise<void> {}

  @ApiDeleteHardHotelDecorator()
  @Delete('/delete/:id')
  async hardDeleteHotel(@Param('id') id: string): Promise<void> {
    return this._hotelService.hardDeleteHotel(id);
  }
}
