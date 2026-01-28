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
  ApiAdminClinics,
  ApiGetListClinicsDecorator,
  ApiGetClinicIdDecorator,
  ApiPostCreateClinicsDecorator,
  ApiPutUpdateClinicsDecorator,
  ApiDeleteHardClinicDecorator,
} from '@modules/admin/clinic/decorators';
import { AdminClinicsService } from '@modules/admin/clinic/services';
import {
  CreateClinicsDto,
  ListClinicsResponseDto,
  ClinicsQuery,
  UpdateClinicsDto,
} from '@modules/admin/clinic/dto/admin.clinic.dto';
import { ClinicEntity } from '@src/entities';

@Controller('admin/clinics')
@ApiAdminClinics()
export class AdminClinicsController {
  constructor(private readonly _clinicService: AdminClinicsService) {}

  @ApiPostCreateClinicsDecorator()
  @Post()
  async createClinics(
    @Body() createClinicsDto: CreateClinicsDto,
  ): Promise<ClinicEntity> {
    return this._clinicService.createClinics(createClinicsDto);
  }

  @ApiPutUpdateClinicsDecorator()
  @Put(':id')
  async updateClinics(
    @Body() updateClinicsDto: UpdateClinicsDto,
    @Param('id') id: number,
  ): Promise<ClinicEntity> {
    return this._clinicService.updateClinics(updateClinicsDto, id);
  }

  @ApiGetListClinicsDecorator()
  @Get()
  async listClinics(
    @Query() query: ClinicsQuery,
  ): Promise<ListClinicsResponseDto> {
    return this._clinicService.listClinics(query.skip, query.limit);
  }

  @ApiGetClinicIdDecorator()
  @Get(':id')
  async findProjectsById(): Promise<void> {}

  @ApiDeleteHardClinicDecorator()
  @Delete('/delete/:id')
  async hardDeleteClinic(@Param('id') id: string): Promise<void> {
    return this._clinicService.hardDeleteClinic(id);
  }
}
