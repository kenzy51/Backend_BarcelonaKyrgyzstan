import {
  IsArray,
  IsDefined,
  IsEnum,
  IsNotEmpty,
  IsNotEmptyObject,
  IsNumber,
  IsObject,
  IsOptional,
  IsString,
  ValidateNested,
  ValidationArguments,
} from 'class-validator';
import { ApiProperty, PartialType } from '@nestjs/swagger';
import { PaginationQuery } from '@shared/dto';
import { InfoPageEntity } from '@src/entities/info-page.entity';
import { InfoPageTypes, InfoPageViewTypes } from '@shared/enums';
import { Type } from 'class-transformer';
import { MultiLanguageDTO } from '@shared/entities';

export class CreateInfoPagesDto {
  @IsDefined()
  @IsNotEmptyObject()
  @IsObject()
  @ValidateNested()
  @Type(() => MultiLanguageDTO)
  @ApiProperty({
    example: {
      ru: 'Заголовок Отеля 1',
      en: 'InfoPage title 1',
      ky: 'Отель заголовок 1',
    },
  })
  title: MultiLanguageDTO;

  @IsDefined()
  @IsNotEmptyObject()
  @IsObject()
  @ValidateNested()
  @Type(() => MultiLanguageDTO)
  @ApiProperty({
    example: {
      ru: 'Текст Отеля 1',
      en: 'InfoPage text 1',
      ky: 'Отель текст 1',
    },
  })
  text: MultiLanguageDTO;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsEnum(InfoPageTypes)
  @ApiProperty({ example: InfoPageTypes.faq })
  info_page_type: InfoPageTypes;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsEnum(InfoPageViewTypes)
  @ApiProperty({
    example: InfoPageViewTypes.barca_experience,
    enum: InfoPageViewTypes,
  })
  view_type: InfoPageViewTypes;

  @IsOptional()
  @IsArray()
  @ApiProperty({ example: ['https://aws.com/s3/bucket=0b1feApbeTO'] })
  images: string[];
}

export class UpdateInfoPagesDto extends PartialType(CreateInfoPagesDto) {}

export class InfoPagesQuery extends PaginationQuery {
  @ApiProperty({
    example: InfoPageTypes.faq,
    enum: InfoPageTypes,
    required: false,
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

  @ApiProperty()
  @IsString()
  @IsOptional()
  title?: string;
}

export class ListInfoPagesResponseDto {
  @IsArray()
  @ApiProperty()
  items: InfoPageEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}
