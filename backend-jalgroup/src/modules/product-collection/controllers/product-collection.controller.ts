import { Controller, Get, Query } from '@nestjs/common';
import {
  ApiProductCollections,
  ApiGetListProductCollectionsDecorator,
  ApiGetProductCollectionsIdDecorator,
  ApiGetProductCollectionsNameDecorator,
} from '@modules/product-collection/decorators';
import { ProductCollectionsService } from '@modules/product-collection/services';
import {
  ListProductCollectionsResponseDto,
  ProductCollectionsQuery,
} from '@modules/product-collection/dto';

@Controller('/product-collections')
@ApiProductCollections()
export class ProductCollectionController {
  constructor(
    private readonly _productCollectionService: ProductCollectionsService,
  ) {}

  @ApiGetListProductCollectionsDecorator()
  @Get()
  async listProductCollections(
    @Query() query: ProductCollectionsQuery,
  ): Promise<ListProductCollectionsResponseDto> {
    return this._productCollectionService.listProductCollections(
      query.skip,
      query.limit,
      query.isMain,
    );
  }

  @ApiGetProductCollectionsIdDecorator()
  @Get(':id')
  async findProductCollectionsById(): Promise<void> {
    return;
  }

  @ApiGetProductCollectionsNameDecorator()
  @Get('/name/:name')
  async findProductCollectionsByName(): Promise<void> {
    return;
  }
}
