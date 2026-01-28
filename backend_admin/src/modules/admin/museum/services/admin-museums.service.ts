import { Injectable } from '@nestjs/common';
import { AdminMuseumsRepository } from '@modules/admin/museum/repositories';
import {
  CreateMuseumsDto,
  ListMuseumsResponseDto,
  UpdateMuseumsDto,
} from '@modules/admin/museum/dto/admin.museum.dto';
import { MuseumEntity, ServiceItemEntity } from '@src/entities';
import { MuseumTypes } from '@shared/enums';
import { AdminServiceItemsRepository } from '@modules/admin/service-item/repositories';
import { MinioSevrice } from '@src/modules/core/minio/minio.service';

@Injectable()
export class AdminMuseumsService {
  constructor(
    private readonly _adminMuseumsRepository: AdminMuseumsRepository,
    private readonly _adminServiceItemsRepository: AdminServiceItemsRepository,
    private readonly _adminMinioService: MinioSevrice,
  ) {}

  async createMuseums(
    createMuseumsDto: CreateMuseumsDto,
  ): Promise<MuseumEntity> {
    const serviceItemsPromises = createMuseumsDto.service_items_ids.map(
      async (el) => {
        return await this._adminServiceItemsRepository.findById(el);
      },
    );

    const serviceItems = await Promise.all(serviceItemsPromises);
    return this._adminMuseumsRepository.saveMuseum(
      createMuseumsDto,
      serviceItems,
    );
  }

  async updateMuseums(
    updateMuseumsDto: UpdateMuseumsDto,
    id: number,
  ): Promise<MuseumEntity> {
    const museum = await this._adminMuseumsRepository.findById(id);
    if (!museum) {
      throw new Error('Museum not found');
    }

    const existingServiceItems = museum.service_items;
    const existingServiceItemIds = existingServiceItems.map((item) => item.id);

    const newServiceItemIds = updateMuseumsDto.service_items_ids;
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

    const updateMuseum = await this._adminMuseumsRepository.updateMuseum(
      id,
      updateMuseumsDto,
      serviceItemsToAddEntities,
      serviceItemsToRemove,
    );
    if (updateMuseumsDto.images) {
      const diff = museum.images.filter(
        (item) => !updateMuseumsDto.images.includes(item),
      );
      await this._adminMinioService.deleteFilesByLink(diff);
    }
    return updateMuseum;
  }

  async listMuseums(
    skip: number = 0,
    take: number = 10,
    type: MuseumTypes = MuseumTypes.bishkek,
  ): Promise<ListMuseumsResponseDto> {
    return this._adminMuseumsRepository.listMuseum(skip, take, type);
  }

  async hardDeleteMuseum(id: string): Promise<void> {
    const museum = await this._adminMuseumsRepository.findById(Number(id));
    await this._adminMuseumsRepository.hardDeleteMuseum(id);
    await this._adminMinioService.deleteFilesByLink(museum.images);
  }
}
