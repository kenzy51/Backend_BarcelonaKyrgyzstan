import { Injectable } from '@nestjs/common';
import { AdminCampsRepository } from '@modules/admin/camp/repositories';
import {
  CreateCampsDto,
  ListCampsResponseDto,
  UpdateCampsDto,
} from '@modules/admin/camp/dto/admin.camp.dto';
import { CampEntity, ServiceItemEntity } from '@src/entities';
import { CampTypes } from '@shared/enums';
import { AdminServiceItemsRepository } from '@modules/admin/service-item/repositories';
import { MinioSevrice } from '@src/modules/core/minio/minio.service';

@Injectable()
export class AdminCampsService {
  constructor(
    private readonly _adminCampsRepository: AdminCampsRepository,
    private readonly _adminServiceItemsRepository: AdminServiceItemsRepository,
    private readonly _adminMinioService: MinioSevrice,
  ) {}

  async createCamps(createCampsDto: CreateCampsDto): Promise<CampEntity> {
    const serviceItemsPromises = createCampsDto.service_items_ids.map(
      async (el) => {
        return await this._adminServiceItemsRepository.findById(el);
      },
    );

    const serviceItems = await Promise.all(serviceItemsPromises);
    return this._adminCampsRepository.saveCamp(createCampsDto, serviceItems);
  }

  async updateCamps(
    updateCampsDto: UpdateCampsDto,
    id: number,
  ): Promise<CampEntity> {
    const camp = await this._adminCampsRepository.findById(id);
    if (!camp) {
      throw new Error('Camp not found');
    }

    const existingServiceItems = camp.service_items;
    const existingServiceItemIds = existingServiceItems.map((item) => item.id);

    const newServiceItemIds = updateCampsDto.service_items_ids;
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

    const updateCamp = await this._adminCampsRepository.updateCamp(
      id,
      updateCampsDto,
      serviceItemsToAddEntities,
      serviceItemsToRemove,
    );
    if (updateCampsDto.images) {
      const diff = camp.images.filter(
        (item) => !updateCampsDto.images.includes(item),
      );
      await this._adminMinioService.deleteFilesByLink(diff);
    }
    return updateCamp;
  }

  async listCamps(
    skip: number = 0,
    take: number = 10,
    type: CampTypes = CampTypes.bishkek,
  ): Promise<ListCampsResponseDto> {
    return this._adminCampsRepository.listCamp(skip, take, type);
  }

  async hardDeleteCamp(id: string): Promise<void> {
    const camp = await this._adminCampsRepository.findById(Number(id));
    await this._adminCampsRepository.hardDeleteCamp(id);
    await this._adminMinioService.deleteFilesByLink(camp.images);
  }
}
