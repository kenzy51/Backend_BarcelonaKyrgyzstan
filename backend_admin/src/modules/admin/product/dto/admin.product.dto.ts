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
import {
  CombinedProductSizesType,
  ProductsType,
  ProductsAvailableStatus,
  ProductsColors,
  ProductsSex,
  ProductsStatuses,
} from '@shared/enums';
import { PaginationQuery } from '@shared/dto';
import { ProductEntity } from '@src/entities/product.entity';
import { MultiLanguageDTO } from '@shared/entities';
import { Type } from 'class-transformer';
import { IsTrueSize, IsValuesIsNumber } from '../validators';

export class CreateProductsDto {
  @IsDefined()
  @IsNotEmptyObject()
  @IsObject()
  @ValidateNested()
  @Type(() => MultiLanguageDTO)
  @ApiProperty({
    example: {
      ru: 'Название Продукта 1',
      en: 'Product name 1',
      ky: 'Продукт Название 1',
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
      ru: 'Описание Продукта 1',
      en: 'Product description 1',
      ky: 'Продукт описание 1',
    },
  })
  description: MultiLanguageDTO;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsArray()
  @ApiProperty({ example: ['https://aws.com/s3/bucket=0b1feApbeTO'] })
  images: string[];

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsEnum(ProductsColors)
  @ApiProperty({ example: ProductsColors.black })
  color: ProductsColors;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsNumber()
  @ApiProperty({ example: 1000 })
  current_price: number;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ example: 1200 })
  old_price: number;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsNumber()
  @ApiProperty({ example: 1 })
  categoryId: number;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsNumber()
  @ApiProperty({ example: 1 })
  collectionId: number;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsEnum(ProductsSex)
  @ApiProperty({ example: ProductsSex.men })
  product_sex: ProductsSex;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsEnum(ProductsType)
  @ApiProperty({ example: ProductsType.shoes })
  product_type: ProductsType;

  @IsOptional()
  @IsNumber()
  @ApiProperty({ example: 0 })
  quantity?: number;

  @IsOptional()
  @IsObject()
  @IsTrueSize()
  @IsValuesIsNumber()
  @ApiProperty({ example: { XS: 3 } })
  sizes?: CombinedProductSizesType;
}

export class UpdateProductsDto extends PartialType(CreateProductsDto) {}

export class ProductsQuery extends PaginationQuery {
  @ApiProperty({ example: ProductsStatuses.active })
  @IsEnum(ProductsStatuses)
  @IsOptional()
  status?: ProductsStatuses;

  @ApiProperty({ example: ProductsAvailableStatus.available })
  @IsEnum(ProductsAvailableStatus)
  @IsOptional()
  product_status?: ProductsAvailableStatus;

  @ApiProperty({ example: ProductsSex.men })
  @IsEnum(ProductsSex)
  @IsOptional()
  product_sex?: ProductsSex;

  @ApiProperty()
  @IsString()
  @IsOptional()
  name?: string;
}

export class ListProductsResponseDto {
  @IsArray()
  @ApiProperty()
  items: ProductEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}

export class StatusProductsDto {
  @IsArray()
  @ApiProperty()
  ids: number[];
}

export class ChangeProductAvailabnessDto {
  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsEnum(ProductsAvailableStatus)
  @ApiProperty({ example: ProductsAvailableStatus.unavailable })
  product_status: ProductsAvailableStatus;
}
