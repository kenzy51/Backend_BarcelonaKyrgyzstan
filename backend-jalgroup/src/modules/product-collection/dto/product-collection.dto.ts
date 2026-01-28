import { IsArray, IsNumber, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { ProductCollectionEntity } from '@src/entities';
import { PaginationQuery } from '@shared/dto';

export class ListProductCollectionsResponseDto {
  @IsArray()
  @ApiProperty()
  items: ProductCollectionEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}

export class ProductCollectionsQuery extends PaginationQuery {
  @ApiProperty({ example: true })
  @IsOptional()
  isMain?: boolean;
}
