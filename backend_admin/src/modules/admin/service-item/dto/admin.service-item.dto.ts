import {
  IsArray,
  IsDefined,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsObject,
  IsOptional,
  ValidateNested,
  ValidationArguments,
} from 'class-validator';
import { ApiProperty, PartialType } from '@nestjs/swagger';
import { BannerExpDto, PaginationQuery } from '@shared/dto';
import { ServiceItemEntity } from '@src/entities/service-item.entity';
import { Type } from 'class-transformer';
import { MultiLanguageDTO } from '@shared/entities';
import { ServiceItemTypes } from '@shared/enums';

export class CreateServiceItemsDto {
  @Type(() => MultiLanguageDTO)
  @ValidateNested()
  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @ApiProperty({
    example: {
      ru: 'Заголовок 1',
      en: 'Title 1',
      ky: 'Заголовок 1',
    },
  })
  title: MultiLanguageDTO;

  @Type(() => MultiLanguageDTO)
  @IsOptional()
  @ApiProperty({
    example: {
      ru: 'Описание 1',
      en: 'Description 1',
      ky: 'Описание 1',
    },
  })
  description: MultiLanguageDTO;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @ValidateNested()
  @Type(() => MultiLanguageDTO)
  @ApiProperty({
    example: {
      ru: 'Текст 1',
      en: 'Text 1',
      ky: 'Текст 1',
    },
  })
  text: MultiLanguageDTO;

  @IsOptional()
  @Type(() => MultiLanguageDTO)
  @ApiProperty({
    example: {
      ru: 'Таблица 1',
      en: 'Table 1',
      ky: 'Таблица 1',
    },
  })
  table: MultiLanguageDTO;

  @IsDefined()
  @IsObject()
  @ValidateNested()
  @Type(() => BannerExpDto)
  @ApiProperty({
    example: {
      ruId: 1,
      enId: 2,
      kyId: 3,
    },
  })
  banners: BannerExpDto;

  @IsOptional()
  @IsArray()
  @ApiProperty({ example: ['https://aws.com/s3/bucket=0b1feApbeTO'] })
  images: string[];

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsEnum(ServiceItemTypes)
  @ApiProperty({ example: ServiceItemTypes.championship })
  service_item_type: ServiceItemTypes;
}

export class UpdateServiceItemsDto extends PartialType(CreateServiceItemsDto) {}

export class ServiceItemsQuery extends PaginationQuery {
  @ApiProperty({ example: ServiceItemTypes.championship })
  @IsEnum(ServiceItemTypes)
  @IsOptional()
  service_item_type?: ServiceItemTypes;
}

export class ListServiceItemsResponseDto {
  @IsArray()
  @ApiProperty()
  items: ServiceItemEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}
