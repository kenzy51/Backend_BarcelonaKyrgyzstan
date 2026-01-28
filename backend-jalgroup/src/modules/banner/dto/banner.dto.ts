import { IsArray, IsEnum, IsNumber, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { BannerEntity } from '@src/entities/banner.entity';
import { PaginationQuery } from '@shared/dto';
import { BannerTypes } from '@shared/enums';

export class ListBannersResponseDto {
  @IsArray()
  @ApiProperty()
  items: BannerEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}

export class BannersQuery extends PaginationQuery {
  @IsEnum(BannerTypes)
  @ApiProperty({ example: BannerTypes.news })
  @IsOptional()
  banner_type?: BannerTypes;
}
