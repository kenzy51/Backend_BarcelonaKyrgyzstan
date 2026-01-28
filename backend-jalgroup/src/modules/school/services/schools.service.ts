import { Injectable } from '@nestjs/common';
import { SchoolsRepository } from '@modules/school/repositories';
import { ListSchoolsResponseDto } from '@modules/school/dto/school.dto';
import { SchoolTypes } from '@shared/enums';

@Injectable()
export class SchoolsService {
  constructor(private readonly _schoolsRepository: SchoolsRepository) {}

  async listSchools(
    skip = 0,
    take = 10,
    type: SchoolTypes = SchoolTypes.bishkek,
  ): Promise<ListSchoolsResponseDto> {
    return this._schoolsRepository.listSchool(skip, take, type);
  }
}
