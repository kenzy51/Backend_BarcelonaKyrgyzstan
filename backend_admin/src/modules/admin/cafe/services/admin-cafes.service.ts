import { Injectable } from '@nestjs/common';
import { AdminCafesRepository } from '@modules/admin/cafe/repositories';
import {
  CreateCafesDto,
  ListCafesResponseDto,
  UpdateCafesDto,
} from '@modules/admin/cafe/dto/admin.cafe.dto';
import { CafeEntity, ServiceItemEntity } from '@src/entities';
import { CafeTypes } from '@shared/enums';
import { AdminServiceItemsRepository } from '@modules/admin/service-item/repositories';
import { MinioSevrice } from '@src/modules/core/minio/minio.service';

@Injectable()
export class AdminCafesService {
  constructor(
    private readonly _adminCafesRepository: AdminCafesRepository,
    private readonly _adminServiceItemsRepository: AdminServiceItemsRepository,
    private readonly _adminMinioService: MinioSevrice,
  ) {}

  async createCafes(createCafesDto: CreateCafesDto): Promise<CafeEntity> {
    const serviceItemsPromises = createCafesDto.service_items_ids.map(
      async (el) => {
        return await this._adminServiceItemsRepository.findById(el);
      },
    );

    const serviceItems = await Promise.all(serviceItemsPromises);
    return this._adminCafesRepository.saveCafe(createCafesDto, serviceItems);
  }

  async updateCafes(
    updateCafesDto: UpdateCafesDto,
    id: number,
  ): Promise<CafeEntity> {
    const cafe = await this._adminCafesRepository.findById(id);
    if (!cafe) {
      throw new Error('Cafe not found');
    }

    const existingServiceItems = cafe.service_items;
    const existingServiceItemIds = existingServiceItems.map((item) => item.id);

    const newServiceItemIds = updateCafesDto.service_items_ids;
    const serviceItemsToAdd = newServiceItemIds.filter(
      (id) => !existingServiceItemIds.includes(id),
    );
    const serviceItemsToRemove = existingServiceItemIds.filter(
      (id) => !newServiceItemIds.includes(id),
    );

    let serviceItemsToAddEntities: ServiceItemEntity[] = [];
    if (serviceItemsToAdd.length) {
      const serviceItemsPromises = serviceItemsToAdd.map(async (el) => {
        return await this._adminServiceItemsRepository.findById(el);
      });

      serviceItemsToAddEntities = await Promise.all(serviceItemsPromises);
    }

    const updateCafe = await this._adminCafesRepository.updateCafe(
      id,
      updateCafesDto,
      serviceItemsToAddEntities,
      serviceItemsToRemove,
    );
    if (updateCafesDto.images) {
      const diff = cafe.images.filter(
        (item) => !updateCafesDto.images.includes(item),
      );
      await this._adminMinioService.deleteFilesByLink(diff);
    }
    return updateCafe;
  }

  async listCafes(
    skip: number = 0,
    take: number = 10,
    type: CafeTypes = CafeTypes.bishkek,
  ): Promise<ListCafesResponseDto> {
    return this._adminCafesRepository.listCafe(skip, take, type);
  }

  async hardDeleteCafe(id: string): Promise<void> {
    const cafe = await this._adminCafesRepository.findById(Number(id));
    await this._adminCafesRepository.hardDeleteCafe(id);
    await this._adminMinioService.deleteFilesByLink(cafe.images);
  }
}
