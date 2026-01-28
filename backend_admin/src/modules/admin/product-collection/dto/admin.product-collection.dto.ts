import {
  IsArray,
  IsBoolean,
  IsDefined,
  IsNotEmpty,
  IsNotEmptyObject,
  IsNumber,
  IsObject,
  IsOptional,
  IsUrl,
  ValidateNested,
  ValidationArguments,
} from 'class-validator';
import { ApiProperty, PartialType } from '@nestjs/swagger';
import { ProductCollectionEntity } from '@src/entities';
import { PaginationQuery } from '@shared/dto';
import { MultiLanguageDTO } from '@shared/entities';
import { Type } from 'class-transformer';

export class CreateProductCollectionsDto {
  @IsDefined()
  @IsNotEmptyObject()
  @IsObject()
  @ValidateNested()
  @Type(() => MultiLanguageDTO)
  @ApiProperty({
    example: {
      ru: 'Название Коллекции Продукта 1',
      en: 'Product Collection name 1',
      ky: 'Коллекциясы Продукт Название 1',
    },
  })
  name: MultiLanguageDTO;

  @IsDefined()
  @IsNotEmptyObject()
  @IsObject()
  @ValidateNested()
  @Type(() => MultiLanguageDTO)
  @ApiProperty({
    example: {
      ru: 'Описание Коллекции Продукта 1',
      en: 'Product Collection description 1',
      ky: 'Коллекциясы Продукт описание 1',
    },
  })
  description: MultiLanguageDTO;

  @IsBoolean()
  @ApiProperty({
    example: false,
    description: 'Is optional value',
    required: false,
  })
  isMain: boolean;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({
    example: true,
    description: 'Is optional value',
    required: false,
  })
  isRecommendation: boolean;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsUrl()
  @ApiProperty({ example: 'https://aws.com/s3/bucket=0b1feApbeTO' })
  image: string;
}

export class UpdateProductCollectionsDto extends PartialType(
  CreateProductCollectionsDto,
) {}

export class ListProductCollectionsResponseDto {
  @IsArray()
  @ApiProperty()
  items: ProductCollectionEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}

export class ProductCollectionsQuery extends PaginationQuery {}
