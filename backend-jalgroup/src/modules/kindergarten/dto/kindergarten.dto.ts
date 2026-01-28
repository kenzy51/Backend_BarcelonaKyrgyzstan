import { IsArray, IsEnum, IsNumber, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { KindergartenEntity } from '@src/entities/kindergarten.entity';
import { KindergartenTypes } from '@shared/enums';
import { PaginationQuery } from '@shared/dto';

export class ListKindergartensResponseDto {
  @IsArray()
  @ApiProperty()
  items: KindergartenEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}

export class KindergartensQuery extends PaginationQuery {
  @ApiProperty({
    example: KindergartenTypes.bishkek,
    required: false,
    enum: KindergartenTypes,
  })
  @IsEnum(KindergartenTypes)
  @IsOptional()
  kindergarten_type?: KindergartenTypes;
}
