import { Injectable } from '@nestjs/common';
import { ProductsRepository } from '../repositories';
import {
  ActualProductQuantityDto,
  ListProductsResponseDto,
  SearchKeywordsDto,
} from '../dto';
import {
  LanguageTypes,
  ProductsColors,
  ProductsSex,
  ProductsSort,
} from '@shared/enums';

@Injectable()
export class ProductService {
  constructor(private readonly _productsRepository: ProductsRepository) {}

  async listProducts(
    skip = 0,
    take = 10,
    sort = ProductsSort.asc,
    lang: LanguageTypes,
    color?: ProductsColors[],
    product_sex?: ProductsSex[],
    collectionId?: number,
    categoryId?: number,
  ): Promise<ListProductsResponseDto> {
    return this._productsRepository.listProduct(
      skip,
      take,
      sort,
      lang,
      color,
      product_sex,
      collectionId,
      categoryId,
    );
  }

  async getActualQuantity(actualDto: ActualProductQuantityDto[]) {
    const actualSizePromise = actualDto.map(async (el) => {
      const { id, size } = el;
      const product = await this._productsRepository.findById(id);

      const productData = { id, size, product };

      if (!product) {
        return Object.assign(productData, { message: 'Product Not Found' });
      }

      if (size && !product.sizes) {
        return Object.assign(productData, {
          message: 'The product has no size range',
        });
      }

      if (size && product.sizes) {
        return Object.assign(productData, {
          message: 'The product needs to be sized',
        });
      }

      if (size && product.sizes && !product.sizes[size]) {
        return Object.assign(productData, {
          message: 'Size not found',
        });
      }

      if (size) {
        return Object.assign(productData, {
          quantity: product.sizes[size],
        });
      } else {
        return Object.assign(productData, {
          quantity: product.quantity,
        });
      }
    });

    return Promise.all(actualSizePromise);
  }

  async findProductsByKeywords(lang: LanguageTypes, dto: SearchKeywordsDto) {
    return this._productsRepository.searchProducts(lang, dto);
  }
}
