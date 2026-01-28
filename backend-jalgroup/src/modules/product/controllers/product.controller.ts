import { Body, Controller, Get, Headers, Post, Query } from '@nestjs/common';
import {
  ActualProductQuantityDto,
  ListProductsResponseDto,
  ProductsQuery,
  SearchKeywordsDto,
} from '@modules/product/dto';
import { ProductService } from '../services';
import {
  ApiActualQuantityDecorator,
  ApiGetByKeywordsProductsDecorator,
  ApiGetListProductsDecorator,
  ApiGetProductsIdDecorator,
  ApiProducts,
} from '../decorators';
import { LanguageTypes } from '@shared/enums';

@Controller('products')
@ApiProducts()
export class ProductsController {
  constructor(private readonly _productService: ProductService) {}

  @ApiGetListProductsDecorator()
  @Get()
  async listProducts(
    @Query() query: ProductsQuery,
    @Headers('accept-language') lang: LanguageTypes = LanguageTypes.ru,
  ): Promise<ListProductsResponseDto> {
    return this._productService.listProducts(
      query.skip,
      query.limit,
      query.sort,
      lang,
      query.color,
      query.product_sex,
      query.collectionId,
      query.categoryId,
    );
  }

  @ApiGetProductsIdDecorator()
  @Get(':id')
  async findProductsById(): Promise<void> {
    return;
  }

  @Post('actual-quantity')
  @ApiActualQuantityDecorator()
  async getActualQuantity(@Body() actualDto: ActualProductQuantityDto[]) {
    return this._productService.getActualQuantity(actualDto);
  }

  @Get('search/keywords')
  @ApiGetByKeywordsProductsDecorator()
  async findProductsByKeywords(
    @Query() searchKeywordsDto: SearchKeywordsDto,
    @Headers('accept-language') lang: LanguageTypes = LanguageTypes.ru,
  ) {
    return this._productService.findProductsByKeywords(lang, searchKeywordsDto);
  }
}
