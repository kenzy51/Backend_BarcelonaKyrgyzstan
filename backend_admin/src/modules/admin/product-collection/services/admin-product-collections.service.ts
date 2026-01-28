import { AdminProductCollectionsRepository } from '@modules/admin/product-collection/repositories';
import { BadRequestException, Injectable } from '@nestjs/common';
import {
  CreateProductCollectionsDto,
  ListProductCollectionsResponseDto,
  UpdateProductCollectionsDto,
} from '@modules/admin/product-collection/dto';
import { ProductCollectionEntity } from '@src/entities';
import { MinioSevrice } from '@src/modules/core/minio/minio.service';

@Injectable()
export class AdminProductCollectionsService {
  constructor(
    private readonly _adminProductCollectionsRepository: AdminProductCollectionsRepository,
    private readonly _adminMinioService: MinioSevrice,
  ) {}

  async createProductCollections(
    createProductsDto: CreateProductCollectionsDto,
  ): Promise<ProductCollectionEntity> {
    await this.validateCollection(createProductsDto);
    return this._adminProductCollectionsRepository.saveProductCollection(
      createProductsDto,
    );
  }

  async updateProductCollections(
    updateProductsDto: UpdateProductCollectionsDto,
    id: number,
  ): Promise<ProductCollectionEntity> {
    this.validateCollection(updateProductsDto);
    const collection =
      await this._adminProductCollectionsRepository.findById(id);
    const updateCollection =
      await this._adminProductCollectionsRepository.updateProductCollection(
        id,
        updateProductsDto,
      );
    if (
      updateProductsDto.image &&
      collection.image !== updateProductsDto.image
    ) {
      await this._adminMinioService.deleteFilesByLink(collection.image);
    }
    return updateCollection;
  }

  async listProductCollections(
    skip: number = 0,
    take: number = 10,
  ): Promise<ListProductCollectionsResponseDto> {
    return this._adminProductCollectionsRepository.listProductCollection(
      skip,
      take,
    );
  }

  async hardDeleteProductCollections(id: number): Promise<void> {
    const collection =
      await this._adminProductCollectionsRepository.findById(id);
    await this._adminProductCollectionsRepository.hardDeleteProductCollection(
      id,
    );
    await this._adminMinioService.deleteFilesByLink(collection.image);
  }

  private async validateCollection(
    collectionDto: CreateProductCollectionsDto | UpdateProductCollectionsDto,
  ) {
    if (collectionDto.isRecommendation) {
      const collections = await this._adminProductCollectionsRepository.find({
        where: { isRecommendation: true },
      });
      if (collections.length >= 2) {
        throw new BadRequestException(
          `Не могут быть выбраны более 3-х рекомендованных коллекций`,
        );
      }
    }
    if (collectionDto.isMain) {
      const collection = await this._adminProductCollectionsRepository.findOne({
        where: { isMain: true },
      });
      if (collection) {
        await this._adminProductCollectionsRepository.updateProductCollection(
          collection.id,
          {
            isMain: false,
          },
        );
      }
    }
  }
}
