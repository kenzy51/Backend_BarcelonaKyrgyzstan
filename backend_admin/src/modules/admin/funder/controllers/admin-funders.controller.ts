import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import {
  ApiAdminFunders,
  ApiDeleteHardFundersDecorator,
  ApiDeleteFundersDecorator,
  ApiGetListFundersDecorator,
  ApiGetFundersIdDecorator,
  ApiPatchActiveFundersDecorator,
  ApiPatchArchiveFundersDecorator,
  ApiPostCreateFundersDecorator,
  ApiPutUpdateFundersDecorator,
} from '@src/modules/admin/funder/decorators';
import { AdminFundersService } from '@src/modules/admin/funder/services';
import {
  CreateFundersDto,
  ListFundersResponseDto,
  StatusFundersDto,
  FundersQuery,
  UpdateFundersDto,
} from '@src/modules/admin/funder/dto/admin.funder.dto';
import { FunderEntity } from '@src/entities';

@Controller('admin/funders')
@ApiAdminFunders()
export class AdminFundersController {
  constructor(private readonly _funderService: AdminFundersService) {}

  @ApiPostCreateFundersDecorator()
  @Post()
  async createFunders(
    @Body() createFundersDto: CreateFundersDto,
  ): Promise<FunderEntity> {
    return this._funderService.createFunders(createFundersDto);
  }

  @ApiPutUpdateFundersDecorator()
  @Put(':id')
  async updateFunders(
    @Body() updateFundersDto: UpdateFundersDto,
    @Param('id') id: number,
  ): Promise<FunderEntity> {
    return this._funderService.updateFunders(updateFundersDto, id);
  }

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
  async findFundersById(): Promise<void> {}

  @ApiPatchArchiveFundersDecorator()
  @Patch('/archive')
  async archiveFunders(
    @Body() archiveFundersDto: StatusFundersDto,
  ): Promise<FunderEntity[]> {
    return this._funderService.archiveFunders(archiveFundersDto);
  }

  @ApiPatchActiveFundersDecorator()
  @Patch('/active')
  async activeFunders(
    @Body() activeFundersDto: StatusFundersDto,
  ): Promise<FunderEntity[]> {
    return this._funderService.activeFunders(activeFundersDto);
  }

  @ApiDeleteFundersDecorator()
  @Patch('/delete')
  async deleteFunders(@Body() deleteFundersDto: StatusFundersDto) {
    return this._funderService.deleteFunders(deleteFundersDto);
  }

  @ApiDeleteHardFundersDecorator()
  @Delete('/delete/:id')
  async hardDeleteFunder(@Param('id') id: number): Promise<void> {
    return this._funderService.hardDeleteFunder(id);
  }
}
