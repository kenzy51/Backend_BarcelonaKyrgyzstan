import { Injectable } from '@nestjs/common';
import { AdminVacanciesRepository } from '@modules/admin/vacancy/repositories';
import {
  CreateVacanciesDto,
  ListVacanciesResponseDto,
  UpdateVacanciesDto,
} from '@modules/admin/vacancy/dto/admin.vacancy.dto';
import { VacancyEntity } from '@src/entities';
import {
  VacancyCities,
  VacancyEmploymentTypes,
  VacancyExperienceTypes,
  VacancyStatuses,
  VacancyTypes,
  VacancyWorkTypes,
} from '@shared/enums';
import { StatusVacanciesDto } from '@modules/admin/vacancy/dto';

@Injectable()
export class AdminVacanciesService {
  constructor(
    private readonly _adminVacanciesRepository: AdminVacanciesRepository,
  ) {}

  async createVacancies(
    createVacanciesDto: CreateVacanciesDto,
  ): Promise<VacancyEntity> {
    return this._adminVacanciesRepository.saveVacancy(createVacanciesDto);
  }

  async updateVacancies(
    updateVacanciesDto: UpdateVacanciesDto,
    id: number,
  ): Promise<VacancyEntity> {
    return await this._adminVacanciesRepository.updateVacancy(
      id,
      updateVacanciesDto,
    );
  }

  async listVacancies(
    skip: number = 0,
    take: number = 10,
    type: VacancyTypes,
    city: VacancyCities,
    status?: VacancyStatuses,
    work_type?: VacancyWorkTypes,
    employment?: VacancyEmploymentTypes,
    experience?: VacancyExperienceTypes,
  ): Promise<ListVacanciesResponseDto> {
    return this._adminVacanciesRepository.listVacancy(
      skip,
      take,
      type,
      city,
      status,
      work_type,
      employment,
      experience,
    );
  }

  async archiveVacancies(
    archiveVacanciesDto: StatusVacanciesDto,
  ): Promise<VacancyEntity[]> {
    const { ids } = archiveVacanciesDto;
    return await Promise.all(
      ids.map(async (id) => {
        return await this._adminVacanciesRepository.archiveVacancy(id);
      }),
    );
  }

  async activeVacancies(
    activeVacanciesDto: StatusVacanciesDto,
  ): Promise<VacancyEntity[]> {
    const { ids } = activeVacanciesDto;
    return await Promise.all(
      ids.map(async (id) => {
        return await this._adminVacanciesRepository.activeVacancy(id);
      }),
    );
  }

  async deleteVacancies(
    deleteVacanciesDto: StatusVacanciesDto,
  ): Promise<VacancyEntity[]> {
    const { ids } = deleteVacanciesDto;
    return await Promise.all(
      ids.map(async (id) => {
        return await this._adminVacanciesRepository.deleteVacancy(id);
      }),
    );
  }

  async hardDeleteVacancies(id: number): Promise<void> {
    return await this._adminVacanciesRepository.hardDeleteVacancy(id);
  }
}
