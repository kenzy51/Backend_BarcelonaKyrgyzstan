import { Controller, Get, Query } from '@nestjs/common';
import {
  ApiClinics,
  ApiGetListClinicsDecorator,
} from '@modules/clinic/decorators';
import { ClinicsService } from '@modules/clinic/services';
import {
  ListClinicsResponseDto,
  ClinicsQuery,
} from '@modules/clinic/dto/clinic.dto';
import { ApiGetClinicsIdDecorator } from '@modules/clinic/decorators';

@Controller('/clinics')
@ApiClinics()
export class ClinicsController {
  constructor(private readonly _clinicService: ClinicsService) {}
  @ApiGetListClinicsDecorator()
  @Get()
  async listClinics(
    @Query() query: ClinicsQuery,
  ): Promise<ListClinicsResponseDto> {
    return this._clinicService.listClinics(query.skip, query.limit);
  }

  @ApiGetClinicsIdDecorator()
  @Get(':id')
  async findClinicsById(): Promise<void> {
    return;
  }
}
