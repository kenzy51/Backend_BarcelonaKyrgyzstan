import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { VacancyEntity } from '@src/entities';
import { ListVacanciesResponseDto } from '@src/modules/vacancy/dto/vacancy.dto';
import {
  VacancyCities,
  VacancyEmploymentTypes,
  VacancyExperienceTypes,
  VacancyStatuses,
  VacancyTypes,
  VacancyWorkTypes,
} from '@shared/enums';

@Injectable()
export class VacanciesRepository {
  constructor(
    @InjectRepository(VacancyEntity)
    private readonly _vacancyRepository: Repository<VacancyEntity>,
  ) {}

  async listVacancy(
    skip: number,
    take: number,
    vacancy_type: VacancyTypes,
    vacancy_city: VacancyCities,
    work_type?: VacancyWorkTypes,
    employment?: VacancyEmploymentTypes,
    experience?: VacancyExperienceTypes,
  ): Promise<ListVacanciesResponseDto> {
    const [vacancy, amount] = await this._vacancyRepository.findAndCount({
      skip,
      take,
      where: {
        vacancy_type,
        vacancy_city,
        work_type,
        employment,
        experience,
        status: VacancyStatuses.active,
      },
    });
    return {
      amount,
      items: vacancy,
    };
  }

  async findById(id: number): Promise<VacancyEntity> {
    return this._vacancyRepository.findOneBy({ id });
  }
}
