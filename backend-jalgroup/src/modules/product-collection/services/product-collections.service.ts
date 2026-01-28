import { ProductCollectionsRepository } from '@modules/product-collection/repositories';
import { Injectable } from '@nestjs/common';
import { ListProductCollectionsResponseDto } from '@modules/product-collection/dto';

@Injectable()
export class ProductCollectionsService {
  constructor(
    private readonly _ProductCollectionsRepository: ProductCollectionsRepository,
  ) {}

  async listProductCollections(
    skip = 0,
    take = 10,
    isMain?: boolean,
  ): Promise<ListProductCollectionsResponseDto> {
    return this._ProductCollectionsRepository.listProductCollection(
      skip,
      take,
      isMain,
    );
  }
}
