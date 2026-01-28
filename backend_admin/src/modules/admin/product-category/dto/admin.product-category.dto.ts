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
import { ProductCategoryEntity } from '@src/entities';
import { PaginationQuery } from '@shared/dto';
import { MultiLanguageDTO } from '@shared/entities';
import { Type } from 'class-transformer';

export class CreateProductCategoriesDto {
  @IsDefined()
  @IsNotEmptyObject()
  @IsObject()
  @ValidateNested()
  @Type(() => MultiLanguageDTO)
  @ApiProperty({
    example: {
      ru: 'Название Категории Продукта 1',
      en: 'Product Category name 1',
      ky: 'Категориясы Продукт Название 1',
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
      ru: 'Описание Категории Продукта 1',
      en: 'Product Category description 1',
      ky: 'Категориясы Продукт описание 1',
    },
  })
  description: MultiLanguageDTO;

  @IsOptional()
  @IsBoolean()
  @ApiProperty({
    example: true,
    description: 'Is optional value',
    required: false,
  })
  isRecommendation: boolean;

  @IsBoolean()
  @ApiProperty({
    example: false,
    description: 'Is optional value',
    required: false,
  })
  isMain: boolean;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsUrl()
  @ApiProperty({ example: 'https://aws.com/s3/bucket=0b1feApbeTO' })
  image: string;
}

export class UpdateProductCategoriesDto extends PartialType(
  CreateProductCategoriesDto,
) {}

export class ListProductCategoriesResponseDto {
  @IsArray()
  @ApiProperty()
  items: ProductCategoryEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}

export class ProductCategoriesQuery extends PaginationQuery {}
