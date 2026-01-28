import { Injectable } from '@nestjs/common';
import { AdminChampionshipsRepository } from '@modules/admin/championship/repositories';
import {
  CreateChampionshipsDto,
  ListChampionshipsResponseDto,
  UpdateChampionshipsDto,
} from '@modules/admin/championship/dto/admin.championship.dto';
import { ChampionshipEntity, ServiceItemEntity } from '@src/entities';
import { AdminServiceItemsRepository } from '@modules/admin/service-item/repositories';

@Injectable()
export class AdminChampionshipsService {
  constructor(
    private readonly _adminChampionshipsRepository: AdminChampionshipsRepository,
    private readonly _adminServiceItemsRepository: AdminServiceItemsRepository,
  ) {}

  async createChampionships(
    createChampionshipsDto: CreateChampionshipsDto,
  ): Promise<ChampionshipEntity> {
    const serviceItemsPromises = createChampionshipsDto.service_items_ids.map(
      async (el) => {
        return await this._adminServiceItemsRepository.findById(el);
      },
    );

    const serviceItems = await Promise.all(serviceItemsPromises);
    return this._adminChampionshipsRepository.saveChampionship(
      createChampionshipsDto,
      serviceItems,
    );
  }

  async updateChampionships(
    updateChampionshipsDto: UpdateChampionshipsDto,
    id: number,
  ): Promise<ChampionshipEntity> {
    const championship = await this._adminChampionshipsRepository.findById(id);
    if (!championship) {
      throw new Error('Championship not found');
    }

    const existingServiceItems = championship.service_items;
    const existingServiceItemIds = existingServiceItems.map((item) => item.id);

    const newServiceItemIds = updateChampionshipsDto.service_items_ids;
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

    return this._adminChampionshipsRepository.updateChampionship(
      id,
      updateChampionshipsDto,
      serviceItemsToAddEntities,
      serviceItemsToRemove,
    );
  }

  async listChampionships(
    skip: number = 0,
    take: number = 10,
  ): Promise<ListChampionshipsResponseDto> {
    return this._adminChampionshipsRepository.listChampionship(skip, take);
  }

  async hardDeleteChampionship(id: string): Promise<void> {
    return await this._adminChampionshipsRepository.hardDeleteChampionship(id);
  }
}
