import { Controller, Get, Query } from '@nestjs/common';
import {
  ApiProductCategories,
  ApiGetListProductCategoriesDecorator,
  ApiGetProductCategoriesIdDecorator,
  ApiGetProductCategoriesNameDecorator,
  ApiGetProductCategoriesFavoriteDecorator,
} from '@modules/product-category/decorators';
import { ProductCategoriesService } from '@modules/product-category/services';
import {
  ListProductCategoriesResponseDto,
  ProductCategoriesQuery,
} from '@modules/product-category/dto';

@Controller('/product-categories')
@ApiProductCategories()
export class ProductCategoryController {
  constructor(
    private readonly _productCategoryService: ProductCategoriesService,
  ) {}

  @ApiGetListProductCategoriesDecorator()
  @Get()
  async listProductCategories(
    @Query() query: ProductCategoriesQuery,
  ): Promise<ListProductCategoriesResponseDto> {
    try {
      return this._productCategoryService.listProductCategories(
        query.skip,
        query.limit,
        query.isRecommendation,
      );
    } catch (error) {
      throw new Error(error);
    }
  }

  @ApiGetProductCategoriesFavoriteDecorator()
  @Get('favorite')
  async getProductCategoriesFavorite(): Promise<void> {
    return;
  }

  @ApiGetProductCategoriesIdDecorator()
  @Get(':id')
  async findProductCategoriesById(): Promise<void> {
    return;
  }

  @ApiGetProductCategoriesNameDecorator()
  @Get('/name/:name')
  async findProductCategoriesByName(): Promise<void> {
    return;
  }
}
