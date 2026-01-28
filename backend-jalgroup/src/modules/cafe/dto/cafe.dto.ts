import { IsArray, IsEnum, IsNumber, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { CafeEntity } from '@src/entities/cafe.entity';
import { CafeTypes } from '@shared/enums';
import { PaginationQuery } from '@shared/dto';

export class ListCafesResponseDto {
  @IsArray()
  @ApiProperty()
  items: CafeEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}

export class CafesQuery extends PaginationQuery {
  @ApiProperty({ example: CafeTypes.bishkek, enum: CafeTypes })
  @IsEnum(CafeTypes)
  @IsOptional()
  cafe_type?: CafeTypes;
}
