import { Controller, Get, Query } from '@nestjs/common';
import {
  ApiMuseums,
  ApiGetListMuseumsDecorator,
} from '@modules/museum/decorators';
import { MuseumsService } from '@modules/museum/services';
import {
  ListMuseumsResponseDto,
  MuseumsQuery,
} from '@modules/museum/dto/museum.dto';
import { ApiGetMuseumsIdDecorator } from '@modules/museum/decorators';

@Controller('/museums')
@ApiMuseums()
export class MuseumsController {
  constructor(private readonly _museumService: MuseumsService) {}
  @ApiGetListMuseumsDecorator()
  @Get()
  async listMuseums(
    @Query() query: MuseumsQuery,
  ): Promise<ListMuseumsResponseDto> {
    return this._museumService.listMuseums(
      query.skip,
      query.limit,
      query.museum_type,
    );
  }

  @ApiGetMuseumsIdDecorator()
  @Get(':id')
  async findMuseumsById(): Promise<void> {
    return;
  }
}
