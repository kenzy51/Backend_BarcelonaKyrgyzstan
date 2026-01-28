import { Injectable } from '@nestjs/common';
import { AdminServiceItemsRepository } from '@modules/admin/service-item/repositories';
import {
  CreateServiceItemsDto,
  ListServiceItemsResponseDto,
  UpdateServiceItemsDto,
} from '@modules/admin/service-item/dto/admin.service-item.dto';
import { ServiceItemEntity } from '@src/entities';
import { ServiceItemTypes } from '@shared/enums';

@Injectable()
export class AdminServiceItemsService {
  constructor(
    private readonly _adminServiceItemsRepository: AdminServiceItemsRepository,
  ) {}

  async createServiceItems(
    createServiceItemsDto: CreateServiceItemsDto,
  ): Promise<ServiceItemEntity> {
    return this._adminServiceItemsRepository.saveServiceItem(
      createServiceItemsDto,
    );
  }

  async updateServiceItems(
    updateServiceItemsDto: UpdateServiceItemsDto,
    id: number,
  ): Promise<ServiceItemEntity> {
    return await this._adminServiceItemsRepository.updateServiceItem(
      id,
      updateServiceItemsDto,
    );
  }

  async listServiceItems(
    skip: number = 0,
    take: number = 10,
    service_item_type?: ServiceItemTypes,
  ): Promise<ListServiceItemsResponseDto> {
    return this._adminServiceItemsRepository.listServiceItem(
      skip,
      take,
      service_item_type,
    );
  }

  async hardDeleteServiceItem(id: string): Promise<void> {
    return await this._adminServiceItemsRepository.hardDeleteServiceItem(id);
  }
}
