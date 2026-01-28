import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import {
  ApiAdminProductCollections,
  ApiDeleteHardProductCollectionsDecorator,
  ApiGetListProductCollectionsDecorator,
  ApiGetProductCollectionsIdDecorator,
  ApiPostCreateProductCollectionsDecorator,
  ApiPutUpdateProductCollectionsDecorator,
} from '@modules/admin/product-collection/decorators';
import { AdminProductCollectionsService } from '@modules/admin/product-collection/services';
import {
  CreateProductCollectionsDto,
  ListProductCollectionsResponseDto,
  ProductCollectionsQuery,
  UpdateProductCollectionsDto,
} from '@modules/admin/product-collection/dto';
import { ProductCollectionEntity } from '@src/entities';

@Controller('admin/product-collections')
@ApiAdminProductCollections()
export class AdminProductCollectionController {
  constructor(
    private readonly _productCollectionService: AdminProductCollectionsService,
  ) {}

  @ApiPostCreateProductCollectionsDecorator()
  @Post()
  async createProductCollections(
    @Body() createProductCollectionsDto: CreateProductCollectionsDto,
  ): Promise<ProductCollectionEntity> {
    return this._productCollectionService.createProductCollections(
      createProductCollectionsDto,
    );
  }

  @ApiPutUpdateProductCollectionsDecorator()
  @Put(':id')
  async updateProductCollections(
    @Body() updateProductCollectionsDto: UpdateProductCollectionsDto,
    @Param('id') id: number,
  ): Promise<ProductCollectionEntity> {
    return this._productCollectionService.updateProductCollections(
      updateProductCollectionsDto,
      id,
    );
  }

  @ApiGetListProductCollectionsDecorator()
  @Get()
  async listProductCollections(
    @Query() query: ProductCollectionsQuery,
  ): Promise<ListProductCollectionsResponseDto> {
    return this._productCollectionService.listProductCollections(
      query.skip,
      query.limit,
    );
  }

  @ApiGetProductCollectionsIdDecorator()
  @Get(':id')
  async findProductCollectionsById(): Promise<void> {}

  @ApiDeleteHardProductCollectionsDecorator()
  @Delete('/delete/:id')
  async hardDeleteProductCollections(@Param('id') id: number): Promise<void> {
    return this._productCollectionService.hardDeleteProductCollections(id);
  }
}
