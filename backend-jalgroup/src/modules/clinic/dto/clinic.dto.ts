import { IsArray, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { ClinicEntity } from '@src/entities/clinic.entity';
import { PaginationQuery } from '@shared/dto';

export class ListClinicsResponseDto {
  @IsArray()
  @ApiProperty()
  items: ClinicEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}

export class ClinicsQuery extends PaginationQuery {}
