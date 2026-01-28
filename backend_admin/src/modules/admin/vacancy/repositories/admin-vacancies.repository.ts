import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { VacancyEntity } from '@src/entities';
import {
  CreateVacanciesDto,
  ListVacanciesResponseDto,
  UpdateVacanciesDto,
} from '@src/modules/admin/vacancy/dto/admin.vacancy.dto';
import {
  VacancyCities,
  VacancyEmploymentTypes,
  VacancyExperienceTypes,
  VacancyStatuses,
  VacancyTypes,
  VacancyWorkTypes,
} from '@shared/enums';

@Injectable()
export class AdminVacanciesRepository {
  constructor(
    @InjectRepository(VacancyEntity)
    private readonly _vacancyRepository: Repository<VacancyEntity>,
  ) {}

  async findByTitle(title: string): Promise<VacancyEntity> {
    return this._vacancyRepository.findOneBy({ title: { ru: title } });
  }

  async saveVacancy(
    createVacancyDto: CreateVacanciesDto,
  ): Promise<VacancyEntity> {
    return this._vacancyRepository.save({
      ...createVacancyDto,
      status: VacancyStatuses.active,
    });
  }

  async updateVacancy(
    id: number,
    updateVacancyDto: UpdateVacanciesDto,
  ): Promise<VacancyEntity> {
    const data = { ...updateVacancyDto, updatedAt: new Date() };
    await this._vacancyRepository.update(id, {
      ...data,
    });
    return this.findById(id);
  }

  async listVacancy(
    skip: number,
    take: number,
    vacancy_type: VacancyTypes,
    vacancy_city: VacancyCities,
    status?: VacancyStatuses,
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
        status,
        work_type,
        employment,
        experience,
      },
      order: { createdAt: 'DESC' },
    });
    return {
      amount,
      items: vacancy,
    };
  }

  async findById(id: number): Promise<VacancyEntity> {
    return this._vacancyRepository.findOneBy({ id });
  }

  async archiveVacancy(id: number): Promise<VacancyEntity> {
    await this._vacancyRepository.update(id, {
      status: VacancyStatuses.archieved,
      updatedAt: new Date(),
    });
    return this.findById(id);
  }

  async activeVacancy(id: number): Promise<VacancyEntity> {
    await this._vacancyRepository.update(id, {
      status: VacancyStatuses.active,
      updatedAt: new Date(),
    });
    return this.findById(id);
  }

  async deleteVacancy(id: number): Promise<VacancyEntity> {
    await this._vacancyRepository.update(id, {
      status: VacancyStatuses.deleted,
      updatedAt: new Date(),
    });
    return this.findById(id);
  }

  async hardDeleteVacancy(id: number): Promise<void> {
    await this._vacancyRepository.delete(id);
  }
}
