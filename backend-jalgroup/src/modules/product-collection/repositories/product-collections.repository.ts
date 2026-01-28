import { ProductCollectionEntity } from '@src/entities';
import { ListProductCollectionsResponseDto } from '@modules/product-collection/dto';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ProductsAvailableStatus, ProductsStatuses } from '@shared/enums';

@Injectable()
export class ProductCollectionsRepository {
  constructor(
    @InjectRepository(ProductCollectionEntity)
    private readonly _productCollectionRepository: Repository<ProductCollectionEntity>,
  ) {}

  async listProductCollection(
    skip: number,
    take: number,
    isRecommendation?: boolean,
  ): Promise<ListProductCollectionsResponseDto> {
    const queryBuilder = this._productCollectionRepository
      .createQueryBuilder('collection')
      .leftJoinAndSelect('collection.products', 'product')
      .andWhere('product.status = :status', { status: ProductsStatuses.active })
      .andWhere('product.product_status = :product_status', {
        product_status: ProductsAvailableStatus.available,
      })
      .skip(skip)
      .take(take);
    if (isRecommendation) {
      queryBuilder.andWhere('collection.isRecommendation = :isRecommendation', {
        isRecommendation,
      });
    }
    const [collection, amount] = await queryBuilder.getManyAndCount();
    return {
      amount,
      items: collection,
    };
  }

  async findById(id: number): Promise<ProductCollectionEntity> {
    return this._productCollectionRepository.findOne({
      where: { id },
      relations: ['products'],
    });
  }

  async findByName(name: string): Promise<ProductCollectionEntity> {
    return this._productCollectionRepository.findOne({
      where: { name },
      relations: ['products'],
    });
  }
}
