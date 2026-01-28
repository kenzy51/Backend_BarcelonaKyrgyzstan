import { IsArray, IsEnum, IsNumber, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { PaginationQuery } from '@shared/dto';
import { SchoolManagementEntity } from '@src/entities/school-management.entity';
import { SchoolManagementTypes } from '@shared/enums';

export class SchoolManagementsQuery extends PaginationQuery {
  @ApiProperty({
    example: SchoolManagementTypes.head,
    enum: SchoolManagementTypes,
    required: false,
  })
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
