import { Controller, Get, Query } from '@nestjs/common';
import {
  ApiApartments,
  ApiGetListApartmentsDecorator,
} from '@modules/apartment/decorators';
import { ApartmentsService } from '@modules/apartment/services';
import {
  ListApartmentsResponseDto,
  ApartmentsQuery,
} from '@modules/apartment/dto/apartment.dto';
import { ApiGetApartmentsIdDecorator } from '@modules/apartment/decorators';

@Controller('/apartments')
@ApiApartments()
export class ApartmentsController {
  constructor(private readonly _apartmentService: ApartmentsService) {}
  @ApiGetListApartmentsDecorator()
  @Get()
  async listApartments(
    @Query() query: ApartmentsQuery,
  ): Promise<ListApartmentsResponseDto> {
    return this._apartmentService.listApartments(
      query.skip,
      query.limit,
      query.apartment_type,
    );
  }

  @ApiGetApartmentsIdDecorator()
  @Get(':id')
  async findApartmentsById(): Promise<void> {
    return;
  }
}
