import { Injectable } from '@nestjs/common';
import { VacanciesRepository } from '@modules/vacancy/repositories';
import { ListVacanciesResponseDto } from '@modules/vacancy/dto/vacancy.dto';
import {
  VacancyCities,
  VacancyEmploymentTypes,
  VacancyExperienceTypes,
  VacancyTypes,
  VacancyWorkTypes,
} from '@shared/enums';

@Injectable()
export class VacanciesService {
  constructor(private readonly _vacanciesRepository: VacanciesRepository) {}

  async listVacancies(
    skip = 0,
    take = 10,
    type: VacancyTypes,
    city: VacancyCities,
    work_type?: VacancyWorkTypes,
    employment?: VacancyEmploymentTypes,
    experience?: VacancyExperienceTypes,
  ): Promise<ListVacanciesResponseDto> {
    return this._vacanciesRepository.listVacancy(
      skip,
      take,
      type,
      city,
      work_type,
      employment,
      experience,
    );
  }
}
