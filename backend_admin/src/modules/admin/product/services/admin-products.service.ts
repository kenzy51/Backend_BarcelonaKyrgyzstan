import { ProductEntity } from '@src/entities';
import { Injectable, NotFoundException } from '@nestjs/common';
import { AdminProductsRepository } from '@modules/admin/product/repositories';
import {
  ChangeProductAvailabnessDto,
  CreateProductsDto,
  ListProductsResponseDto,
  StatusProductsDto,
  UpdateProductsDto,
} from '@modules/admin/product/dto';
import {
  ProductsAvailableStatus,
  ProductsSex,
  ProductsStatuses,
} from '@shared/enums';
import { AdminProductCategoriesRepository } from '@modules/admin/product-category/repositories';
import { AdminProductCollectionsRepository } from '@modules/admin/product-collection/repositories';
import { MinioSevrice } from '@src/modules/core/minio/minio.service';

@Injectable()
export class AdminProductsService {
  constructor(
    private readonly _adminProductsRepository: AdminProductsRepository,
    private readonly _adminProductCategoriesRepository: AdminProductCategoriesRepository,
    private readonly _adminProductCollectionsRepository: AdminProductCollectionsRepository,
    private readonly _adminMinioService: MinioSevrice,
  ) {}

  async createProducts(
    createProductsDto: CreateProductsDto,
  ): Promise<ProductEntity> {
    const category = await this._adminProductCategoriesRepository.findById(
      createProductsDto.categoryId,
    );
    if (!category)
      throw new NotFoundException(
        `Category ${createProductsDto.categoryId} doesn't Exists`,
      );
    const collection = await this._adminProductCollectionsRepository.findById(
      createProductsDto.collectionId,
    );
    if (!collection)
      throw new NotFoundException(
        `Collection ${createProductsDto.collectionId} doesn't Exists`,
      );
    return await this._adminProductsRepository.saveProduct(
      createProductsDto,
      category,
      collection,
    );
  }

  async updateProducts(
    updateProductsDto: UpdateProductsDto,
    id: number,
  ): Promise<ProductEntity> {
    let collection, category;
    const categoryAndCollection = {};
    if (updateProductsDto.categoryId) {
      category = await this._adminProductCategoriesRepository.findById(
        updateProductsDto.categoryId,
      );
      if (!category)
        throw new NotFoundException(
          `Category ${updateProductsDto.categoryId} doesn't Exists`,
        );
      Object.assign(categoryAndCollection, { category });
    }
    if (updateProductsDto.collectionId) {
      collection = await this._adminProductCollectionsRepository.findById(
        updateProductsDto.collectionId,
      );
      if (!collection)
        throw new NotFoundException(
          `Collection ${updateProductsDto.collectionId} doesn't Exists`,
        );
      Object.assign(categoryAndCollection, { collection });
    }
    const product = await this._adminProductsRepository.findById(id);
    const updateProduct = await this._adminProductsRepository.updateProduct(
      id,
      updateProductsDto,
      categoryAndCollection,
    );
    const diff = product.images.filter(
      (item) => !updateProductsDto.images.includes(item),
    );
    await this._adminMinioService.deleteFilesByLink(diff);
    return updateProduct;
  }

  async listProducts(
    status: ProductsStatuses = ProductsStatuses.active,
    product_status: ProductsAvailableStatus = ProductsAvailableStatus.available,
    product_sex?: ProductsSex,
    skip: number = 0,
    take: number = 10,
    name?: string,
  ): Promise<ListProductsResponseDto> {
    return this._adminProductsRepository.listProduct(
      skip,
      take,
      status,
      product_status,
      product_sex,
      name,
    );
  }

  async archiveProducts(
    archiveProductsDto: StatusProductsDto,
  ): Promise<ProductEntity[]> {
    const { ids } = archiveProductsDto;
    return await Promise.all(
      ids.map(async (id) => {
        return await this._adminProductsRepository.archiveProduct(id);
      }),
    );
  }

  async activeProducts(
    activeProductsDto: StatusProductsDto,
  ): Promise<ProductEntity[]> {
    const { ids } = activeProductsDto;
    return await Promise.all(
      ids.map(async (id) => {
        return await this._adminProductsRepository.activeProduct(id);
      }),
    );
  }

  async deleteProducts(
    deleteProductsDto: StatusProductsDto,
  ): Promise<ProductEntity[]> {
    const { ids } = deleteProductsDto;
    return await Promise.all(
      ids.map(async (id) => {
        return await this._adminProductsRepository.deleteProduct(id);
      }),
    );
  }

  async hardDeleteProducts(id: number): Promise<void> {
    const product = await this._adminProductsRepository.findById(id);
    await this._adminProductsRepository.hardDeleteProduct(id);
    await this._adminMinioService.deleteFilesByLink(product.images);
  }

  async changeProductAvailabness(
    id: number,
    changeProductAvailabnessDto: ChangeProductAvailabnessDto,
  ): Promise<ProductEntity> {
    return await this._adminProductsRepository.changeProductAvailabness(
      id,
      changeProductAvailabnessDto.product_status,
    );
  }
}
