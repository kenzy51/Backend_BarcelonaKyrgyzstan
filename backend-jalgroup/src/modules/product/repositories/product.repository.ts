import {
  LanguageTypes,
  ProductsAvailableStatus,
  ProductsColors,
  ProductsSex,
  ProductsSort,
  ProductsStatuses,
} from '@shared/enums';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { ProductEntity } from '@src/entities';
import { Repository } from 'typeorm';
import { SearchKeywordsDto } from '../dto';

@Injectable()
export class ProductsRepository {
  constructor(
    @InjectRepository(ProductEntity)
    private readonly _productRepository: Repository<ProductEntity>,
  ) {}

  async listProduct(
    skip: number,
    take: number,
    sort: ProductsSort,
    lang: LanguageTypes,
    color?: ProductsColors[],
    product_sex?: ProductsSex[],
    collectionId?: number,
    categoryId?: number,
  ) {
    if (!LanguageTypes[lang]) lang = LanguageTypes.ru;
    const builder = this._productRepository.createQueryBuilder('product');
    builder.setParameters({
      lang,
      color,
      product_sex,
      collectionId,
      categoryId,
      status: ProductsStatuses.active,
      product_status: ProductsAvailableStatus.available,
    });
    builder
      .leftJoinAndSelect('product.category', 'category')
      .leftJoinAndSelect('product.collection', 'collection');
    if (color) {
      builder.andWhere('color IN (:...color)');
    }
    if (product_sex) {
      builder.andWhere('product_sex IN (:...product_sex)');
    }
    if (collectionId) {
      builder.setParameters({ collectionId });
      builder.andWhere(`collection.id = :collectionId`, { collectionId });
    }
    if (categoryId) {
      builder.setParameters({ categoryId });
      builder.andWhere(`category.id = :categoryId`, { categoryId });
    }
    const [items, amount] = await builder
      .andWhere('status = :status AND product_status = :product_status')
      .skip(skip)
      .take(take)
      .orderBy('product.current_price', sort.toUpperCase() as 'ASC' | 'DESC')
      .getManyAndCount();
    return {
      amount,
      items,
    };
  }

  async findById(id: number): Promise<ProductEntity> {
    return this._productRepository.findOneBy({
      id,
      status: ProductsStatuses.active,
      product_status: ProductsAvailableStatus.available,
    });
  }

  async updateSizesQuantityProduct(
    id: number,
    sizes,
    quantity: number,
  ): Promise<void> {
    await this._productRepository.update(
      {
        id,
        status: ProductsStatuses.active,
        product_status: ProductsAvailableStatus.available,
      },
      {
        sizes,
        quantity,
      },
    );
  }

  async updateQuantityProduct(id: number, quantity: number): Promise<void> {
    await this._productRepository.update(
      {
        id,
        status: ProductsStatuses.active,
        product_status: ProductsAvailableStatus.available,
      },
      { quantity },
    );
  }

  async searchProducts(
    lang: LanguageTypes,
    { skip, limit, keywords }: SearchKeywordsDto,
  ) {
    const tokens = keywords
      .split(' ')
      .map((token) => `${token}:*`)
      .join(' | ');
    const query = `
      SELECT
        (SELECT COUNT(*)
        FROM product
        WHERE status = 'active' 
        AND to_tsvector(jsonb_build_object('name', name->$2, 'description', description->$2)) @@ to_tsquery($1)) AS total,
        json_agg(product.*) AS items
      FROM (
        SELECT *
        FROM product
        WHERE to_tsvector(jsonb_build_object('name', name->$2, 'description', description->$2)) @@ to_tsquery($1)
        ORDER BY ts_rank_cd(to_tsvector(jsonb_build_object('name', name->$2, 'description', description->$2)), to_tsquery($1)) DESC
        LIMIT $3 OFFSET $4
      ) AS product;
    `;

    const [{ total, items }] = await this._productRepository.query(query, [
      tokens,
      lang,
      limit,
      skip,
    ]);
    return { amount: Number(total), items: items || [] };
  }
}
