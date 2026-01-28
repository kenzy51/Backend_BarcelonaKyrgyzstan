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
  ApiAdminVacancies,
  ApiGetListVacanciesDecorator,
  ApiGetVacancyIdDecorator,
  ApiPostCreateVacanciesDecorator,
  ApiPutUpdateVacanciesDecorator,
  ApiDeleteVacanciesDecorator,
  ApiDeleteHardVacanciesDecorator,
  ApiPatchActiveVacanciesDecorator,
  ApiPatchArchiveVacanciesDecorator,
} from '@modules/admin/vacancy/decorators';
import { AdminVacanciesService } from '@modules/admin/vacancy/services';
import {
  CreateVacanciesDto,
  ListVacanciesResponseDto,
  VacanciesQuery,
  UpdateVacanciesDto,
} from '@modules/admin/vacancy/dto/admin.vacancy.dto';
import { VacancyEntity } from '@src/entities';
import { StatusVacanciesDto } from '@modules/admin/vacancy/dto';

@Controller('admin/vacancies')
@ApiAdminVacancies()
export class AdminVacanciesController {
  constructor(private readonly _vacancyService: AdminVacanciesService) {}

  @ApiPostCreateVacanciesDecorator()
  @Post()
  async createVacancies(
    @Body() createVacanciesDto: CreateVacanciesDto,
  ): Promise<VacancyEntity> {
    return this._vacancyService.createVacancies(createVacanciesDto);
  }

  @ApiPutUpdateVacanciesDecorator()
  @Put(':id')
  async updateVacancies(
    @Body() updateVacanciesDto: UpdateVacanciesDto,
    @Param('id') id: number,
  ): Promise<VacancyEntity> {
    return this._vacancyService.updateVacancies(updateVacanciesDto, id);
  }

  @ApiGetListVacanciesDecorator()
  @Get()
  async listVacancies(
    @Query() query: VacanciesQuery,
  ): Promise<ListVacanciesResponseDto> {
    return this._vacancyService.listVacancies(
      query.skip,
      query.limit,
      query.vacancy_type,
      query.vacancy_city,
      query.status,
      query.work_type,
      query.employment,
      query.experience,
    );
  }

  @ApiGetVacancyIdDecorator()
  @Get(':id')
  async findProjectsById(): Promise<void> {}

  @ApiPatchArchiveVacanciesDecorator()
  @Patch('/archive')
  async archiveVacancies(
    @Body() archiveVacanciesDto: StatusVacanciesDto,
  ): Promise<VacancyEntity[]> {
    return this._vacancyService.archiveVacancies(archiveVacanciesDto);
  }

  @ApiPatchActiveVacanciesDecorator()
  @Patch('/active')
  async activeVacancies(
    @Body() activeVacanciesDto: StatusVacanciesDto,
  ): Promise<VacancyEntity[]> {
    return this._vacancyService.activeVacancies(activeVacanciesDto);
  }

  @ApiDeleteVacanciesDecorator()
  @Patch('/delete')
  async deleteVacancies(
    @Body() deleteVacanciesDto: StatusVacanciesDto,
  ): Promise<VacancyEntity[]> {
    return this._vacancyService.deleteVacancies(deleteVacanciesDto);
  }

  @ApiDeleteHardVacanciesDecorator()
  @Delete('/delete/:id')
  async hardDeleteVacancies(@Param('id') id: number): Promise<void> {
    return this._vacancyService.hardDeleteVacancies(id);
  }
}
