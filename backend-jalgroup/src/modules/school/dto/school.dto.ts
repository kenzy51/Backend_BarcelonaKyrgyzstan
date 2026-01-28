import { IsArray, IsEnum, IsNumber, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { SchoolEntity } from '@src/entities/school.entity';
import { SchoolTypes } from '@shared/enums';
import { PaginationQuery } from '@shared/dto';

export class ListSchoolsResponseDto {
  @IsArray()
  @ApiProperty()
  items: SchoolEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}

export class SchoolsQuery extends PaginationQuery {
  @ApiProperty({ example: SchoolTypes.bishkek, enum: SchoolTypes })
  @IsEnum(SchoolTypes)
  @IsOptional()
  school_type?: SchoolTypes;
}
