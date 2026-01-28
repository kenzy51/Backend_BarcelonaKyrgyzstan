import {
  IsArray,
  IsDefined,
  IsEnum,
  IsNotEmpty,
  IsNotEmptyObject,
  IsNumber,
  IsObject,
  IsOptional,
  ValidateNested,
  ValidationArguments,
} from 'class-validator';
import { ApiProperty, PartialType } from '@nestjs/swagger';
import { PaginationQuery } from '@shared/dto';
import { VacancyEntity } from '@src/entities/vacancy.entity';
import {
  VacancyCities,
  VacancyEmploymentTypes,
  VacancyExperienceTypes,
  VacancyStatuses,
  VacancyTypes,
  VacancyWorkTypes,
} from '@shared/enums';
import { MultiLanguageDTO } from '@shared/entities';
import { Type } from 'class-transformer';

export class CreateVacanciesDto {
  @IsDefined()
  @IsNotEmptyObject()
  @IsObject()
  @ValidateNested()
  @Type(() => MultiLanguageDTO)
  @ApiProperty({
    example: {
      ru: 'Заголовок вакансии 1',
      en: 'Vacancy title 1',
      ky: 'Вакансиясы заголовок 1',
    },
  })
  title: MultiLanguageDTO;

  @IsDefined()
  @IsNotEmptyObject()
  @IsObject()
  @ValidateNested()
  @Type(() => MultiLanguageDTO)
  @ApiProperty({
    example: {
      ru: 'Описание вакансии 1',
      en: 'Vacancy description 1',
      ky: 'Вакансиясы описание 1',
    },
  })
  description: MultiLanguageDTO;

  @IsDefined()
  @IsNotEmptyObject()
  @IsObject()
  @ValidateNested()
  @Type(() => MultiLanguageDTO)
  @ApiProperty({
    example: {
      ru: 'Условия вакансии 1',
      en: 'Vacancy conditions 1',
      ky: 'Вакансиясы условие 1',
    },
  })
  work_conditions: MultiLanguageDTO;

  @IsDefined()
  @IsNotEmptyObject()
  @IsObject()
  @ValidateNested()
  @Type(() => MultiLanguageDTO)
  @ApiProperty({
    example: {
      ru: 'Навыки вакансии 1',
      en: 'Vacancy skills 1',
      ky: 'Вакансиясы навыки 1',
    },
  })
  skills: MultiLanguageDTO;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsEnum(VacancyCities)
  @ApiProperty({ example: VacancyCities.bishkek })
  vacancy_city: VacancyCities;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsEnum(VacancyTypes)
  @ApiProperty({ example: VacancyTypes.jalgroup })
  vacancy_type: VacancyTypes;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsEnum(VacancyExperienceTypes)
  @ApiProperty({ example: VacancyExperienceTypes.less_one })
  experience: VacancyExperienceTypes;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsEnum(VacancyEmploymentTypes)
  @ApiProperty({ example: VacancyEmploymentTypes.full_time })
  employment: VacancyEmploymentTypes;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsEnum(VacancyWorkTypes)
  @ApiProperty({ example: VacancyWorkTypes.remote })
  work_type: VacancyWorkTypes;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsNumber()
  @ApiProperty({ example: 1000 })
  min_salary: number;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsNumber()
  @ApiProperty({ example: 2000 })
  max_salary: number;
}

export class UpdateVacanciesDto extends PartialType(CreateVacanciesDto) {}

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

  @ApiProperty({ example: VacancyStatuses.active })
  @IsEnum(VacancyStatuses)
  @IsOptional()
  status?: VacancyStatuses;
}

export class ListVacanciesResponseDto {
  @IsArray()
  @ApiProperty()
  items: VacancyEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}

export class StatusVacanciesDto {
  @IsArray()
  @ApiProperty()
  ids: number[];
}
