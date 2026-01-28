import { Controller, Get, Query } from '@nestjs/common';
import { ApiCafes, ApiGetListCafesDecorator } from '@modules/cafe/decorators';
import { CafesService } from '@modules/cafe/services';
import { ListCafesResponseDto, CafesQuery } from '@modules/cafe/dto/cafe.dto';
import { ApiGetCafesIdDecorator } from '@modules/cafe/decorators';

@Controller('/cafes')
@ApiCafes()
export class CafesController {
  constructor(private readonly _cafeService: CafesService) {}
  @ApiGetListCafesDecorator()
  @Get()
  async listCafes(@Query() query: CafesQuery): Promise<ListCafesResponseDto> {
    return this._cafeService.listCafes(
      query.skip,
      query.limit,
      query.cafe_type,
    );
  }

  @ApiGetCafesIdDecorator()
  @Get(':id')
  async findCafesById(): Promise<void> {
    return;
  }
}
