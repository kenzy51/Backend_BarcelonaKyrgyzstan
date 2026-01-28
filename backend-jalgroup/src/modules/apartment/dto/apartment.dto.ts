import { IsArray, IsEnum, IsNumber, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { ApartmentEntity } from '@src/entities/apartment.entity';
import { ApartmentTypes } from '@shared/enums';
import { PaginationQuery } from '@shared/dto';

export class ListApartmentsResponseDto {
  @IsArray()
  @ApiProperty()
  items: ApartmentEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}

export class ApartmentsQuery extends PaginationQuery {
  @ApiProperty({ example: ApartmentTypes.apartment, enum: ApartmentTypes })
  @IsEnum(ApartmentTypes)
  @IsOptional()
  apartment_type?: ApartmentTypes;
}
