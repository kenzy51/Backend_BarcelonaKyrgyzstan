import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { SchoolManagementEntity } from '@src/entities';
import { ListSchoolManagementsResponseDto } from '@src/modules/school-management/dto';
import {
  SchoolManagementsStatuses,
  SchoolManagementTypes,
} from '@shared/enums';

@Injectable()
export class SchoolManagementsRepository {
  constructor(
    @InjectRepository(SchoolManagementEntity)
    private readonly _schoolManagementRepository: Repository<SchoolManagementEntity>,
  ) {}

  async listSchoolManagement(
    skip: number,
    take: number,
    school_management_type?: SchoolManagementTypes,
  ): Promise<ListSchoolManagementsResponseDto> {
    const [schoolManagement, amount] =
      await this._schoolManagementRepository.findAndCount({
        skip,
        take,
        where: {
          status: SchoolManagementsStatuses.active,
          school_management_type,
        },
      });
    return {
      amount,
      items: schoolManagement,
    };
  }

  async findById(id: number): Promise<SchoolManagementEntity> {
    return this._schoolManagementRepository.findOneBy({ id });
  }
}
