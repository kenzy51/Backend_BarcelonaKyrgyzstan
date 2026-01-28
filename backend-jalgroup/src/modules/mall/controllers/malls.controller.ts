import { Controller, Get, Query } from '@nestjs/common';
import { ApiMalls, ApiGetListMallsDecorator } from '@modules/mall/decorators';
import { MallsService } from '@modules/mall/services';
import { ListMallsResponseDto, MallsQuery } from '@modules/mall/dto/mall.dto';
import { ApiGetMallsIdDecorator } from '@modules/mall/decorators';

@Controller('/malls')
@ApiMalls()
export class MallsController {
  constructor(private readonly _mallService: MallsService) {}
  @ApiGetListMallsDecorator()
  @Get()
  async listMalls(@Query() query: MallsQuery): Promise<ListMallsResponseDto> {
    return this._mallService.listMalls(
      query.skip,
      query.limit,
      query.mall_type,
    );
  }

  @ApiGetMallsIdDecorator()
  @Get(':id')
  async findMallsById(): Promise<void> {
    return;
  }
}
