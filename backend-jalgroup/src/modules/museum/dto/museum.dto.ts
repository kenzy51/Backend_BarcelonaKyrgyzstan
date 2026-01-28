import { IsArray, IsEnum, IsNumber, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { MuseumEntity } from '@src/entities/museum.entity';
import { MuseumTypes } from '@shared/enums';
import { PaginationQuery } from '@shared/dto';

export class ListMuseumsResponseDto {
  @IsArray()
  @ApiProperty()
  items: MuseumEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}

export class MuseumsQuery extends PaginationQuery {
  @ApiProperty({
    example: MuseumTypes.bishkek,
    required: false,
    enum: MuseumTypes,
  })
  @IsEnum(MuseumTypes)
  @IsOptional()
  museum_type?: MuseumTypes;
}
