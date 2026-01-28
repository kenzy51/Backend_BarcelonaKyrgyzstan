import { Controller, Get, Query } from '@nestjs/common';
import {
  ApiVacancies,
  ApiGetListVacanciesDecorator,
} from '@modules/vacancy/decorators';
import { VacanciesService } from '@modules/vacancy/services';
import {
  ListVacanciesResponseDto,
  VacanciesQuery,
} from '@modules/vacancy/dto/vacancy.dto';
import { ApiGetVacanciesIdDecorator } from '@modules/vacancy/decorators';

@Controller('/vacancies')
@ApiVacancies()
export class VacanciesController {
  constructor(private readonly _vacancyService: VacanciesService) {}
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
      query.work_type,
      query.employment,
      query.experience,
    );
  }

  @ApiGetVacanciesIdDecorator()
  @Get(':id')
  async findVacanciesById(): Promise<void> {
    return;
  }
}
