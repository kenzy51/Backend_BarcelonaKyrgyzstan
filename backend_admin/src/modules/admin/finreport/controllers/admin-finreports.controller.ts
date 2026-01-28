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
  ApiAdminFinreports,
  ApiGetListFinreportsDecorator,
  ApiGetFinreportIdDecorator,
  ApiPostCreateFinreportsDecorator,
  ApiPutUpdateFinreportsDecorator,
  ApiDeleteHardFinreportDecorator,
} from '@modules/admin/finreport/decorators';
import { AdminFinreportsService } from '@modules/admin/finreport/services';
import {
  CreateFinreportsDto,
  ListFinreportsResponseDto,
  FinreportsQuery,
  UpdateFinreportsDto,
} from '@modules/admin/finreport/dto/admin.finreport.dto';
import { FinreportEntity } from '@src/entities';

@Controller('admin/finreports')
@ApiAdminFinreports()
export class AdminFinreportsController {
  constructor(private readonly _finreportService: AdminFinreportsService) {}

  @ApiPostCreateFinreportsDecorator()
  @Post()
  async createFinreports(
    @Body() createFinreportsDto: CreateFinreportsDto,
  ): Promise<FinreportEntity> {
    return this._finreportService.createFinreports(createFinreportsDto);
  }

  @ApiPutUpdateFinreportsDecorator()
  @Put(':id')
  async updateFinreports(
    @Body() updateFinreportsDto: UpdateFinreportsDto,
    @Param('id') id: number,
  ): Promise<FinreportEntity> {
    return this._finreportService.updateFinreports(updateFinreportsDto, id);
  }

  @ApiGetListFinreportsDecorator()
  @Get()
  async listFinreports(
    @Query() query: FinreportsQuery,
  ): Promise<ListFinreportsResponseDto> {
    return this._finreportService.listFinreports(
      query.skip,
      query.limit,
      query.finreport_type,
      query.quarter_type,
      query.year,
      query.title,
    );
  }

  @ApiGetFinreportIdDecorator()
  @Get(':id')
  async findProjectsById(): Promise<void> {}

  @ApiDeleteHardFinreportDecorator()
  @Delete('/delete/:id')
  async hardDeleteFinreport(@Param('id') id: string): Promise<void> {
    return this._finreportService.hardDeleteFinreport(id);
  }
}
