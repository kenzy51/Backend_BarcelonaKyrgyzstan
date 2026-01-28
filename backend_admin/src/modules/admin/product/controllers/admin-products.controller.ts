import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import {
  ApiAdminProducts,
  ApiDeleteHardProductsDecorator,
  ApiDeleteProductsDecorator,
  ApiGetListProductsDecorator,
  ApiGetProductsIdDecorator,
  ApiPatchActiveProductsDecorator,
  ApiPatchArchiveProductsDecorator,
  ApiPatchChangeProductAvailabnessDecorator,
  ApiPostCreateProductsDecorator,
  ApiPutUpdateProductsDecorator,
} from '@modules/admin/product/decorators';
import { AdminProductsService } from '@modules/admin/product/services';
import {
  ChangeProductAvailabnessDto,
  CreateProductsDto,
  ListProductsResponseDto,
  ProductsQuery,
  StatusProductsDto,
  UpdateProductsDto,
} from '@modules/admin/product/dto';
import { ProductEntity } from '@src/entities';

@Controller('admin/products')
@ApiAdminProducts()
export class AdminProductsController {
  constructor(private readonly _productService: AdminProductsService) {}

  @ApiPostCreateProductsDecorator()
  @Post()
  async createProducts(
    @Body() createProductsDto: CreateProductsDto,
  ): Promise<ProductEntity> {
    return this._productService.createProducts(createProductsDto);
  }

  @ApiPutUpdateProductsDecorator()
  @Put(':id')
  async updateProducts(
    @Body() updateProductsDto: UpdateProductsDto,
    @Param('id') id: number,
  ): Promise<ProductEntity> {
    return this._productService.updateProducts(updateProductsDto, id);
  }

  @ApiGetListProductsDecorator()
  @Get()
  async listProducts(
    @Query() query: ProductsQuery,
  ): Promise<ListProductsResponseDto> {
    return this._productService.listProducts(
      query.status,
      query.product_status,
      query.product_sex,
      query.skip,
      query.limit,
      query.name,
    );
  }

  @ApiGetProductsIdDecorator()
  @Get(':id')
  async findProductsById(): Promise<void> {}

  @ApiPatchArchiveProductsDecorator()
  @Patch('/archive')
  async archiveProducts(
    @Body() archiveProductsDto: StatusProductsDto,
  ): Promise<ProductEntity[]> {
    return this._productService.archiveProducts(archiveProductsDto);
  }

  @ApiPatchActiveProductsDecorator()
  @Patch('/active')
  async activeProducts(
    @Body() activeProductsDto: StatusProductsDto,
  ): Promise<ProductEntity[]> {
    return this._productService.activeProducts(activeProductsDto);
  }

  @ApiDeleteProductsDecorator()
  @Patch('/delete')
  async deleteProducts(
    @Body() deleteProductsDto: StatusProductsDto,
  ): Promise<ProductEntity[]> {
    return this._productService.deleteProducts(deleteProductsDto);
  }

  @ApiDeleteHardProductsDecorator()
  @Delete('/delete/:id')
  async hardDeleteProducts(@Param('id') id: number): Promise<void> {
    return this._productService.hardDeleteProducts(id);
  }

  @ApiPatchChangeProductAvailabnessDecorator()
  @Patch('/change-availabness/:id')
  async changeProductAvailabness(
    @Param('id') id: number,
    @Body() changeProductAvailabnessDto: ChangeProductAvailabnessDto,
  ): Promise<ProductEntity> {
    return this._productService.changeProductAvailabness(
      id,
      changeProductAvailabnessDto,
    );
  }
}
