import { IsArray, IsEnum, IsNumber, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { VacancyEntity } from '@src/entities/vacancy.entity';
import {
  VacancyTypes,
  VacancyCities,
  VacancyExperienceTypes,
  VacancyEmploymentTypes,
  VacancyWorkTypes,
} from '@shared/enums';
import { PaginationQuery } from '@shared/dto';

export class ListVacanciesResponseDto {
  @IsArray()
  @ApiProperty()
  items: VacancyEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}

export class VacanciesQuery extends PaginationQuery {
  @ApiProperty({ example: VacancyTypes.jalgroup })
  @IsEnum(VacancyTypes)
  @IsOptional()
  vacancy_type?: VacancyTypes;

  @ApiProperty({ example: VacancyCities.bishkek })
  @IsEnum(VacancyCities)
  @IsOptional()
  vacancy_city?: VacancyCities;

  @ApiProperty({ example: VacancyExperienceTypes.less_one })
  @IsEnum(VacancyExperienceTypes)
  @IsOptional()
  experience?: VacancyExperienceTypes;

  @ApiProperty({ example: VacancyEmploymentTypes.full_time })
  @IsEnum(VacancyEmploymentTypes)
  @IsOptional()
  employment?: VacancyEmploymentTypes;

  @ApiProperty({ example: VacancyWorkTypes.remote })
  @IsEnum(VacancyWorkTypes)
  @IsOptional()
  work_type?: VacancyWorkTypes;
}
