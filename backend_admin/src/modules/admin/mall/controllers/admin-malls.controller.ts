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
  ApiAdminMalls,
  ApiDeleteHardMallDecorator,
  ApiGetListMallsDecorator,
  ApiGetMallIdDecorator,
  ApiPostCreateMallsDecorator,
  ApiPutUpdateMallsDecorator,
} from '@modules/admin/mall/decorators';
import { AdminMallsService } from '@modules/admin/mall/services';
import {
  CreateMallsDto,
  ListMallsResponseDto,
  MallsQuery,
  UpdateMallsDto,
} from '@modules/admin/mall/dto/admin.mall.dto';
import { MallEntity } from '@src/entities';

@Controller('admin/malls')
@ApiAdminMalls()
export class AdminMallsController {
  constructor(private readonly _mallService: AdminMallsService) {}

  @ApiPostCreateMallsDecorator()
  @Post()
  async createMalls(
    @Body() createMallsDto: CreateMallsDto,
  ): Promise<MallEntity> {
    return this._mallService.createMalls(createMallsDto);
  }

  @ApiPutUpdateMallsDecorator()
  @Put(':id')
  async updateMalls(
    @Body() updateMallsDto: UpdateMallsDto,
    @Param('id') id: number,
  ): Promise<MallEntity> {
    return this._mallService.updateMalls(updateMallsDto, id);
  }

  @ApiGetListMallsDecorator()
  @Get()
  async listMalls(@Query() query: MallsQuery): Promise<ListMallsResponseDto> {
    return this._mallService.listMalls(
      query.skip,
      query.limit,
      query.mall_type,
    );
  }

  @ApiGetMallIdDecorator()
  @Get(':id')
  async findProjectsById(): Promise<void> {}

  @ApiDeleteHardMallDecorator()
  @Delete('/delete/:id')
  async hardDeleteMall(@Param('id') id: string): Promise<void> {
    return this._mallService.hardDeleteMall(id);
  }
}
