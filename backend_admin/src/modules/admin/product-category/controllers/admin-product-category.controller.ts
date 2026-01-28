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
  ApiAdminProductCategories,
  ApiDeleteHardProductCategoriesDecorator,
  ApiGetListProductCategoriesDecorator,
  ApiGetProductCategoriesIdDecorator,
  ApiPostCreateProductCategoriesDecorator,
  ApiPutUpdateProductCategoriesDecorator,
} from '@modules/admin/product-category/decorators';
import { AdminProductCategoriesService } from '@modules/admin/product-category/services';
import {
  CreateProductCategoriesDto,
  ListProductCategoriesResponseDto,
  ProductCategoriesQuery,
  UpdateProductCategoriesDto,
} from '@modules/admin/product-category/dto';
import { ProductCategoryEntity } from '@src/entities';

@Controller('admin/product-categories')
@ApiAdminProductCategories()
export class AdminProductCategoryController {
  constructor(
    private readonly _productCategoryService: AdminProductCategoriesService,
  ) {}

  @ApiPostCreateProductCategoriesDecorator()
  @Post()
  async createProductCategories(
    @Body() createProductCategoriesDto: CreateProductCategoriesDto,
  ): Promise<ProductCategoryEntity> {
    return this._productCategoryService.createProductCategories(
      createProductCategoriesDto,
    );
  }

  @ApiPutUpdateProductCategoriesDecorator()
  @Put(':id')
  async updateProductCategories(
    @Body() updateProductCategoriesDto: UpdateProductCategoriesDto,
    @Param('id') id: number,
  ): Promise<ProductCategoryEntity> {
    return this._productCategoryService.updateProductCategories(
      updateProductCategoriesDto,
      id,
    );
  }

  @ApiGetListProductCategoriesDecorator()
  @Get()
  async listProductCategories(
    @Query() query: ProductCategoriesQuery,
  ): Promise<ListProductCategoriesResponseDto> {
    return this._productCategoryService.listProductCategories(
      query.skip,
      query.limit,
    );
  }

  @ApiGetProductCategoriesIdDecorator()
  @Get(':id')
  async findProductCategoriesById(): Promise<void> {}

  @ApiDeleteHardProductCategoriesDecorator()
  @Delete('/delete/:id')
  async hardDeleteProductCategories(@Param('id') id: number): Promise<void> {
    return this._productCategoryService.hardDeleteProductCategories(id);
  }
}
