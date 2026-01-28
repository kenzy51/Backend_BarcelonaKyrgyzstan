import {
  IsArray,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { PaginationQuery } from '@shared/dto';
import { ProductEntity } from '@src/entities';
import {
  CombinedProductSizesType,
  ProductsColors,
  ProductsSex,
  ProductsSort,
} from '@shared/enums';
import { Transform } from 'class-transformer';

export class ProductsQuery extends PaginationQuery {
  @ApiProperty({ example: ProductsSex.men, required: false, type: String })
  @Transform(({ value }: { value: string }) =>
    value.split(',').map((el) => el.trim()),
  )
  @IsOptional()
  product_sex?: ProductsSex[];

  @ApiProperty({
    example: ProductsColors.black,
    required: false,
    type: String,
  })
  @Transform(({ value }: { value: string }) =>
    value.split(',').map((el) => el.trim()),
  )
  @IsOptional()
  color?: ProductsColors[];

  @ApiProperty({
    example: ProductsSort.asc,
    required: false,
    enum: ProductsSort,
  })
  @IsEnum(ProductsSort)
  @IsOptional()
  sort?: ProductsSort;

  @ApiProperty({ example: 1, required: false, type: Number })
  @IsNumber()
  @Transform(({ value }) => +value)
  @IsOptional()
  categoryId?: number;

  @ApiProperty({ example: 1, required: false, type: Number })
  @IsNumber()
  @Transform(({ value }) => +value)
  @IsOptional()
  collectionId?: number;
}

export class ListProductsResponseDto {
  @IsArray()
  @ApiProperty()
  items: ProductEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}

export class ActualProductQuantityDto {
  @ApiProperty({ example: 1, required: true })
  @IsNotEmpty()
  @IsNumber()
  id: number;

  @ApiProperty({ example: 'XL', required: false })
  @IsOptional()
  @IsString()
  size?: keyof CombinedProductSizesType;
}

export class SearchKeywordsDto extends PaginationQuery {
  @ApiProperty({ example: 'Продукт', required: true })
  @IsNotEmpty()
  @IsString()
  keywords: string;
}
