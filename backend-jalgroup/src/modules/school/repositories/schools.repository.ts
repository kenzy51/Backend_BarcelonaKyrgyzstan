import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { SchoolEntity } from '@src/entities';
import { ListSchoolsResponseDto } from '@src/modules/school/dto/school.dto';
import { SchoolTypes } from '@shared/enums';

@Injectable()
export class SchoolsRepository {
  constructor(
    @InjectRepository(SchoolEntity)
    private readonly _schoolRepository: Repository<SchoolEntity>,
  ) {}

  async listSchool(
    skip: number,
    take: number,
    school_type: SchoolTypes,
  ): Promise<ListSchoolsResponseDto> {
    const [school, amount] = await this._schoolRepository.findAndCount({
      skip,
      take,
      relations: ['service_items'],
      where: { school_type },
    });
    return {
      amount,
      items: school,
    };
  }

  async findById(id: number): Promise<SchoolEntity> {
    return this._schoolRepository.findOne({
      where: { id },
      relations: ['service_items'],
    });
  }
}
