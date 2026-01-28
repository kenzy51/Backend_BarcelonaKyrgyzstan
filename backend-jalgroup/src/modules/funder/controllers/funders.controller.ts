import { Controller, Get, Query } from '@nestjs/common';
import {
  ApiFunders,
  ApiGetListFundersDecorator,
  ApiGetFundersIdDecorator,
} from '@modules/funder/decorators';
import { FundersService } from '@modules/funder/services';
import {
  ListFundersResponseDto,
  FundersQuery,
} from '@modules/funder/dto/funder.dto';

@Controller('funders')
@ApiFunders()
export class FundersController {
  constructor(private readonly _funderService: FundersService) {}

  @ApiGetListFundersDecorator()
  @Get()
  async listFunders(
    @Query() query: FundersQuery,
  ): Promise<ListFundersResponseDto> {
    return this._funderService.listFunders(
      query.status,
      query.funder_type,
      query.skip,
      query.limit,
    );
  }

  @ApiGetFundersIdDecorator()
  @Get(':id')
  async findFundersById(): Promise<void> {
    return;
  }
}
