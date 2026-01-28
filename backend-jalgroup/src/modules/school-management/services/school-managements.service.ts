import { Injectable } from '@nestjs/common';
import { SchoolManagementsRepository } from '@modules/school-management/repositories';
import { ListSchoolManagementsResponseDto } from '@modules/school-management/dto';
import { SchoolManagementTypes } from '@shared/enums';

@Injectable()
export class SchoolManagementsService {
  constructor(
    private readonly _schoolManagementsRepository: SchoolManagementsRepository,
  ) {}

  async listSchoolManagements(
    skip = 0,
    take = 10,
    school_management_type?: SchoolManagementTypes,
  ): Promise<ListSchoolManagementsResponseDto> {
    return this._schoolManagementsRepository.listSchoolManagement(
      skip,
      take,
      school_management_type,
    );
  }
}
