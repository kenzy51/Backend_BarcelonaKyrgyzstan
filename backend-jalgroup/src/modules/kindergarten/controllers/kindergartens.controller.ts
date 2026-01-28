import { Controller, Get, Query } from '@nestjs/common';
import {
  ApiKindergartens,
  ApiGetListKindergartensDecorator,
} from '@modules/kindergarten/decorators';
import { KindergartensService } from '@modules/kindergarten/services';
import {
  ListKindergartensResponseDto,
  KindergartensQuery,
} from '@modules/kindergarten/dto/kindergarten.dto';
import { ApiGetKindergartensIdDecorator } from '@modules/kindergarten/decorators';

@Controller('/kindergartens')
@ApiKindergartens()
export class KindergartensController {
  constructor(private readonly _kindergartenService: KindergartensService) {}
  @ApiGetListKindergartensDecorator()
  @Get()
  async listKindergartens(
    @Query() query: KindergartensQuery,
  ): Promise<ListKindergartensResponseDto> {
    return this._kindergartenService.listKindergartens(
      query.skip,
      query.limit,
      query.kindergarten_type,
    );
  }

  @ApiGetKindergartensIdDecorator()
  @Get(':id')
  async findKindergartensById(): Promise<void> {
    return;
  }
}
