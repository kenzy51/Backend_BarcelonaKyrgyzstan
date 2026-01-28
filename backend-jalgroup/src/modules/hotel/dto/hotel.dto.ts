import { IsArray, IsEnum, IsNumber, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { HotelEntity } from '@src/entities/hotel.entity';
import { HotelTypes } from '@shared/enums';
import { PaginationQuery } from '@shared/dto';

export class ListHotelsResponseDto {
  @IsArray()
  @ApiProperty()
  items: HotelEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}

export class HotelsQuery extends PaginationQuery {
  @ApiProperty({
    example: HotelTypes.bishkek,
    required: false,
    enum: HotelTypes,
  })
  @IsEnum(HotelTypes)
  @IsOptional()
  hotel_type?: HotelTypes;
}
