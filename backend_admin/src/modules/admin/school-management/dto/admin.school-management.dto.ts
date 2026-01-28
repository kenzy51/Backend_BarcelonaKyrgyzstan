import {
  IsArray,
  IsDefined,
  IsEnum,
  IsNotEmpty,
  IsNotEmptyObject,
  IsNumber,
  IsObject,
  IsOptional,
  IsUrl,
  ValidateNested,
  ValidationArguments,
} from 'class-validator';
import { ApiProperty, PartialType } from '@nestjs/swagger';
import {
  SchoolManagementsStatuses,
  SchoolManagementTypes,
} from '@shared/enums';
import { PaginationQuery } from '@shared/dto';
import { SchoolManagementEntity } from '@src/entities/school-management.entity';
import { Type } from 'class-transformer';
import { MultiLanguageDTO } from '@shared/entities';

export class CreateSchoolManagementsDto {
  @IsDefined()
  @IsNotEmptyObject()
  @IsObject()
  @ValidateNested()
  @Type(() => MultiLanguageDTO)
  @ApiProperty({
    example: {
      ru: 'Том',
      en: 'Tom',
      ky: 'Том',
    },
  })
  firstname: MultiLanguageDTO;

  @IsDefined()
  @IsNotEmptyObject()
  @IsObject()
  @ValidateNested()
  @Type(() => MultiLanguageDTO)
  @ApiProperty({
    example: {
      ru: 'Сэмпл',
      en: 'Sample',
      ky: 'Сэмпл',
    },
  })
  lastname: MultiLanguageDTO;

  @IsOptional()
  @IsEnum(SchoolManagementTypes)
  @ApiProperty({ example: SchoolManagementTypes.director })
  school_management_type?: SchoolManagementTypes;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsUrl()
  @ApiProperty({ example: 'https://aws.com/s3/bucket=0b1feApbeTO' })
  photo: string;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsNumber()
  @ApiProperty({ example: 1 })
  schoolId: number;
}

export class UpdateSchoolManagementsDto extends PartialType(
  CreateSchoolManagementsDto,
) {}

export class SchoolManagementsQuery extends PaginationQuery {
  @ApiProperty({ example: SchoolManagementsStatuses.active })
  @IsEnum(SchoolManagementsStatuses)
  @IsOptional()
  status?: SchoolManagementsStatuses;

  @ApiProperty({ example: SchoolManagementTypes.director })
  @IsEnum(SchoolManagementTypes)
  @IsOptional()
  school_management_type?: SchoolManagementTypes;
}

export class ListSchoolManagementsResponseDto {
  @IsArray()
  @ApiProperty()
  items: SchoolManagementEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}

export class StatusSchoolManagementsDto {
  @IsArray()
  @ApiProperty()
  ids: number[];
}
