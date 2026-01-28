import { ProductCategoriesRepository } from '@modules/product-category/repositories';
import { Injectable } from '@nestjs/common';
import { ListProductCategoriesResponseDto } from '@modules/product-category/dto';

@Injectable()
export class ProductCategoriesService {
  constructor(
    private readonly _ProductCategoriesRepository: ProductCategoriesRepository,
  ) {}

  async listProductCategories(
    skip = 0,
    take = 10,
    isRecommendation?: boolean,
  ): Promise<ListProductCategoriesResponseDto> {
    return this._ProductCategoriesRepository.listProductCategory(
      skip,
      take,
      isRecommendation,
    );
  }
}
