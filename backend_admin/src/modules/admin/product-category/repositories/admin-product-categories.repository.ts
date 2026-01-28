import { ProductCategoryEntity } from '@src/entities';
import {
  CreateProductCategoriesDto,
  ListProductCategoriesResponseDto,
  UpdateProductCategoriesDto,
} from '@modules/admin/product-category/dto';
import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { FindManyOptions, Repository } from 'typeorm';

@Injectable()
export class AdminProductCategoriesRepository {
  constructor(
    @InjectRepository(ProductCategoryEntity)
    private readonly _productCategoryRepository: Repository<ProductCategoryEntity>,
  ) {}

  async saveProductCategory(
    createProductCategoriesDto: CreateProductCategoriesDto,
  ): Promise<ProductCategoryEntity> {
    if (createProductCategoriesDto.isRecommendation) {
      const collections = await this._productCategoryRepository.find({
        where: { isRecommendation: true },
      });
      if (collections.length >= 2) {
        throw new BadRequestException(
          `Не могут быть выбраны более 3-х рекомендованных category`,
        );
      }
    }
    return this._productCategoryRepository.save({
      ...createProductCategoriesDto,
    });
  }

  async updateProductCategory(
    id: number,
    updateProductDto: UpdateProductCategoriesDto,
  ): Promise<ProductCategoryEntity> {
    const data = { ...updateProductDto, updatedAt: new Date() };
    await this._productCategoryRepository.update(id, {
      ...data,
    });
    return this.findById(id);
  }

  async listProductCategory(
    skip: number,
    take: number,
  ): Promise<ListProductCategoriesResponseDto> {
    const [category, amount] =
      await this._productCategoryRepository.findAndCount({
        skip,
        take,
        order: { createdAt: 'DESC' },
      });
    return {
      amount,
      items: category,
    };
  }

  async findById(id: number): Promise<ProductCategoryEntity> {
    return this._productCategoryRepository.findOneBy({ id });
  }

  async findOne(option: FindManyOptions<ProductCategoryEntity>) {
    return this._productCategoryRepository.findOne(option);
  }

  async find(option: FindManyOptions<ProductCategoryEntity>) {
    return this._productCategoryRepository.find(option);
  }

  async hardDeleteProductCategory(id: number): Promise<void> {
    await this._productCategoryRepository.delete(id);
  }

  async findByName(name: string): Promise<ProductCategoryEntity> {
    return this._productCategoryRepository.findOneBy({ name: { ru: name } });
  }
}
