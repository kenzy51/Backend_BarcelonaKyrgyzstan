import { IsArray, IsEnum, IsNumber, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { InfoPageEntity } from '@src/entities/info-page.entity';
import { InfoPageTypes, InfoPageViewTypes } from '@shared/enums';
import { PaginationQuery } from '@shared/dto';

export class ListInfoPagesResponseDto {
  @IsArray()
  @ApiProperty()
  items: InfoPageEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}

export class InfoPagesQuery extends PaginationQuery {
  @ApiProperty({
    example: InfoPageTypes.faq,
    required: false,
    enum: InfoPageTypes,
  })
  @IsEnum(InfoPageTypes)
  @IsOptional()
  info_page_type?: InfoPageTypes;

  @ApiProperty({
    example: InfoPageViewTypes.barca_experience,
    required: false,
    enum: InfoPageViewTypes,
  })
  @IsEnum(InfoPageViewTypes)
  @IsOptional()
  view_type?: InfoPageViewTypes;
}
