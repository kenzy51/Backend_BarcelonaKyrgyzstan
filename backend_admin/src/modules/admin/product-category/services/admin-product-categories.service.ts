import { AdminProductCategoriesRepository } from '@modules/admin/product-category/repositories';
import { BadRequestException, Injectable } from '@nestjs/common';
import {
  CreateProductCategoriesDto,
  ListProductCategoriesResponseDto,
  UpdateProductCategoriesDto,
} from '@modules/admin/product-category/dto';
import { ProductCategoryEntity } from '@src/entities';
import { MinioSevrice } from '@src/modules/core/minio/minio.service';

@Injectable()
export class AdminProductCategoriesService {
  constructor(
    private readonly _adminProductCategoriesRepository: AdminProductCategoriesRepository,
    private readonly _adminMinioService: MinioSevrice,
  ) {}

  async createProductCategories(
    createProductsDto: CreateProductCategoriesDto,
  ): Promise<ProductCategoryEntity> {
    await this.validateCaregory(createProductsDto);
    return this._adminProductCategoriesRepository.saveProductCategory(
      createProductsDto,
    );
  }

  async updateProductCategories(
    updateProductsDto: UpdateProductCategoriesDto,
    id: number,
  ): Promise<ProductCategoryEntity> {
    await this.validateCaregory(updateProductsDto);
    const categoory = await this._adminProductCategoriesRepository.findById(id);
    const updateCategory =
      await this._adminProductCategoriesRepository.updateProductCategory(
        id,
        updateProductsDto,
      );
    if (
      updateProductsDto.image &&
      categoory.image !== updateProductsDto.image
    ) {
      await this._adminMinioService.deleteFilesByLink(categoory.image);
    }
    return updateCategory;
  }

  async listProductCategories(
    skip: number = 0,
    take: number = 10,
  ): Promise<ListProductCategoriesResponseDto> {
    return this._adminProductCategoriesRepository.listProductCategory(
      skip,
      take,
    );
  }

  async hardDeleteProductCategories(id: number): Promise<void> {
    const categoory = await this._adminProductCategoriesRepository.findById(id);
    await this._adminProductCategoriesRepository.hardDeleteProductCategory(id);
    await this._adminMinioService.deleteFilesByLink(categoory.image);
  }

  private async validateCaregory(
    categoriesDto: CreateProductCategoriesDto | UpdateProductCategoriesDto,
  ) {
    if (categoriesDto.isRecommendation) {
      const categoory = await this._adminProductCategoriesRepository.find({
        where: { isRecommendation: true },
      });
      if (categoory.length >= 2) {
        throw new BadRequestException(
          `Не могут быть выбраны более 3-х рекомендованных category`,
        );
      }
    }
    if (categoriesDto.isMain) {
      const categoory = await this._adminProductCategoriesRepository.findOne({
        where: { isMain: true },
      });
      if (categoory) {
        await this._adminProductCategoriesRepository.updateProductCategory(
          categoory.id,
          {
            isMain: false,
          },
        );
      }
    }
  }
}
