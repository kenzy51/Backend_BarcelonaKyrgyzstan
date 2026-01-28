import { ProductCollectionEntity } from '@src/entities';
import {
  CreateProductCollectionsDto,
  ListProductCollectionsResponseDto,
  UpdateProductCollectionsDto,
} from '@modules/admin/product-collection/dto';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindManyOptions, Repository } from 'typeorm';

@Injectable()
export class AdminProductCollectionsRepository {
  constructor(
    @InjectRepository(ProductCollectionEntity)
    private readonly _productCollectionRepository: Repository<ProductCollectionEntity>,
  ) {}

  async saveProductCollection(
    createProductCollectionsDto: CreateProductCollectionsDto,
  ): Promise<ProductCollectionEntity> {
    return this._productCollectionRepository.save({
      ...createProductCollectionsDto,
    });
  }

  async updateProductCollection(
    id: number,
    updateProductDto: UpdateProductCollectionsDto,
  ): Promise<ProductCollectionEntity> {
    const data = { ...updateProductDto, updatedAt: new Date() };
    await this._productCollectionRepository.update(id, {
      ...data,
    });
    return this.findById(id);
  }

  async listProductCollection(
    skip: number,
    take: number,
  ): Promise<ListProductCollectionsResponseDto> {
    const [collection, amount] =
      await this._productCollectionRepository.findAndCount({
        skip,
        take,
        order: { createdAt: 'DESC' },
      });
    return {
      amount,
      items: collection,
    };
  }

  async findById(id: number): Promise<ProductCollectionEntity> {
    return this._productCollectionRepository.findOneBy({ id });
  }

  async find(option: FindManyOptions<ProductCollectionEntity>) {
    return this._productCollectionRepository.find(option);
  }

  async findOne(option: FindManyOptions<ProductCollectionEntity>) {
    return this._productCollectionRepository.findOne(option);
  }

  async hardDeleteProductCollection(id: number): Promise<void> {
    await this._productCollectionRepository.delete(id);
  }

  async findByName(name: string): Promise<ProductCollectionEntity> {
    return this._productCollectionRepository.findOneBy({ name: { ru: name } });
  }
}
