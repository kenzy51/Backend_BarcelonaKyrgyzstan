import { Controller, Get, Query } from '@nestjs/common';
import {
  ApiFinreports,
  ApiGetListFinreportsDecorator,
} from '@modules/finreport/decorators';
import { FinreportsService } from '@modules/finreport/services';
import {
  ListFinreportsResponseDto,
  FinreportsQuery,
} from '@modules/finreport/dto/finreport.dto';
import { ApiGetFinreportsIdDecorator } from '@modules/finreport/decorators';

@Controller('/finreports')
@ApiFinreports()
export class FinreportsController {
  constructor(private readonly _finreportService: FinreportsService) {}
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
    );
  }

  @ApiGetFinreportsIdDecorator()
  @Get(':id')
  async findFinreportsById(): Promise<void> {
    return;
  }
}
