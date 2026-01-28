import { IsArray, IsEnum, IsNumber, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { MallEntity } from '@src/entities/mall.entity';
import { MallTypes } from '@shared/enums';
import { PaginationQuery } from '@shared/dto';

export class ListMallsResponseDto {
  @IsArray()
  @ApiProperty()
  items: MallEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}

export class MallsQuery extends PaginationQuery {
  @ApiProperty({
    example: MallTypes.bishkek,
    required: false,
    enum: MallTypes,
  })
  @IsEnum(MallTypes)
  @IsOptional()
  mall_type?: MallTypes;
}
