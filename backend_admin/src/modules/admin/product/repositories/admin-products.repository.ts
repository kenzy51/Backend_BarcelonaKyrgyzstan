import {
  ProductsAvailableStatus,
  ProductsSex,
  ProductsStatuses,
} from '@shared/enums';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import {
  ProductCategoryEntity,
  ProductCollectionEntity,
  ProductEntity,
} from '@src/entities';
import { Repository } from 'typeorm';
import {
  CreateProductsDto,
  ListProductsResponseDto,
  UpdateProductsDto,
} from '@modules/admin/product/dto';
import { omitValue } from '@shared/utils';

@Injectable()
export class AdminProductsRepository {
  constructor(
    @InjectRepository(ProductEntity)
    private readonly _productRepository: Repository<ProductEntity>,
  ) {}

  async saveProduct(
    createProductDto: CreateProductsDto,
    category: ProductCategoryEntity,
    collection: ProductCollectionEntity,
  ): Promise<ProductEntity> {
    const productCategory = await omitValue(createProductDto, [
      'categoryId',
      'collectionId',
    ]);
    const product: ProductEntity = {
      ...productCategory,
      category,
      collection,
      status: ProductsStatuses.active,
      product_status: ProductsAvailableStatus.available,
      sold_amount: 0,
    };
    return this._productRepository.save(
      this._productRepository.create(product),
    );
  }

  async updateProduct(
    id: number,
    updateProductDto: UpdateProductsDto,
    categoryAndCollection: {
      category?: ProductCategoryEntity;
      collection?: ProductCollectionEntity;
    },
  ): Promise<ProductEntity> {
    const product = await omitValue(updateProductDto, [
      'categoryId',
      'collectionId',
    ]);
    const data: ProductEntity = {
      ...product,
      updatedAt: new Date(),
      category: categoryAndCollection.category,
      collection: categoryAndCollection.collection,
    };
    await this._productRepository.update(
      id,
      this._productRepository.create(data),
    );
    return this.findById(id);
  }

  async listProduct(
    skip: number,
    take: number,
    status: ProductsStatuses,
    product_status: ProductsAvailableStatus,
    product_sex?: ProductsSex,
    name?: string,
  ): Promise<ListProductsResponseDto> {
    const builder = this._productRepository.createQueryBuilder('product');

    if (name) {
      const regex = new RegExp(
        name.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&'),
        'i',
      );
      builder.andWhere("LOWER(product.name ->> 'ru') ~ :regex", {
        regex: regex.source.toLowerCase(),
      });
    }

    if (product_sex) {
      builder.andWhere({ product_sex });
    }
    const [product, amount] = await builder
      .andWhere({ status, product_status })
      .skip(skip)
      .take(take)
      .orderBy('product.createdAt', 'DESC')
      .leftJoinAndSelect('product.category', 'category')
      .leftJoinAndSelect('product.collection', 'collection')
      .getManyAndCount();
    return {
      amount,
      items: product,
    };
  }

  async findById(id: number): Promise<ProductEntity> {
    return this._productRepository.findOneBy({ id });
  }

  async findByName(name: string): Promise<ProductEntity> {
    return this._productRepository.findOneBy({ name: { ru: name } });
  }

  async archiveProduct(id: number): Promise<ProductEntity> {
    await this._productRepository.update(id, {
      status: ProductsStatuses.archieved,
      updatedAt: new Date(),
    });
    return this.findById(id);
  }

  async activeProduct(id: number): Promise<ProductEntity> {
    await this._productRepository.update(id, {
      status: ProductsStatuses.active,
      updatedAt: new Date(),
    });
    return this.findById(id);
  }

  async deleteProduct(id: number): Promise<ProductEntity> {
    await this._productRepository.update(id, {
      status: ProductsStatuses.deleted,
      updatedAt: new Date(),
    });
    return this.findById(id);
  }

  async hardDeleteProduct(id: number): Promise<void> {
    await this._productRepository.delete(id);
  }

  async changeProductAvailabness(
    id: number,
    product_status: ProductsAvailableStatus,
  ): Promise<ProductEntity> {
    await this._productRepository.update(id, {
      product_status,
    });
    return this.findById(id);
  }
}
