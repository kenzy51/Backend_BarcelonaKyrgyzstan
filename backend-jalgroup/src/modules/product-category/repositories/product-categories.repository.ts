import { ProductCategoryEntity } from '@src/entities';
import { ListProductCategoriesResponseDto } from '@modules/product-category/dto';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProductsAvailableStatus, ProductsStatuses } from '@shared/enums';

@Injectable()
export class ProductCategoriesRepository {
  constructor(
    @InjectRepository(ProductCategoryEntity)
    private readonly _productCategoryRepository: Repository<ProductCategoryEntity>,
  ) {}

  async listProductCategory(
    skip: number,
    take: number,
    isRecommendation?: boolean,
  ): Promise<ListProductCategoriesResponseDto> {
    const queryBuilder = this._productCategoryRepository
      .createQueryBuilder('category')
      .leftJoinAndSelect('category.products', 'product')
      .andWhere('product.status = :status', { status: ProductsStatuses.active })
      .andWhere('product.product_status = :product_status', {
        product_status: ProductsAvailableStatus.available,
      })
      .skip(skip)
      .take(take);
    if (isRecommendation) {
      queryBuilder.andWhere('category.isRecommendation = :isRecommendation', {
        isRecommendation,
      });
    }
    const [category, amount] = await queryBuilder.getManyAndCount();
    return {
      amount,
      items: category,
    };
  }

  async getFavoritCategory() {
    return this._productCategoryRepository.findAndCount({
      where: { isRecommendation: true },
      relations: ['products'],
    });
  }

  async findById(id: number): Promise<ProductCategoryEntity> {
    return this._productCategoryRepository.findOne({
      where: { id: id },
      relations: ['products'],
    });
  }

  async findByName(name: string): Promise<ProductCategoryEntity> {
    return this._productCategoryRepository.findOne({
      where: { name },
      relations: ['products'],
    });
  }
}
