import { IsArray, IsNumber, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { ProductCategoryEntity } from '@src/entities';
import { PaginationQuery } from '@shared/dto';

export class ListProductCategoriesResponseDto {
  @IsArray()
  @ApiProperty()
  items: ProductCategoryEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}

export class ProductCategoriesQuery extends PaginationQuery {
  @ApiProperty({ example: true })
  @IsOptional()
  isRecommendation?: boolean;
}
