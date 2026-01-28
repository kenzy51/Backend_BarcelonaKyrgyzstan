import { Injectable } from '@nestjs/common';
import { AdminClinicsRepository } from '@modules/admin/clinic/repositories';
import {
  CreateClinicsDto,
  ListClinicsResponseDto,
  UpdateClinicsDto,
} from '@modules/admin/clinic/dto/admin.clinic.dto';
import { ClinicEntity, ServiceItemEntity } from '@src/entities';
import { AdminServiceItemsRepository } from '@modules/admin/service-item/repositories';
import { MinioSevrice } from '@modules/core/minio/minio.service';

@Injectable()
export class AdminClinicsService {
  constructor(
    private readonly _adminClinicsRepository: AdminClinicsRepository,
    private readonly _adminServiceItemsRepository: AdminServiceItemsRepository,
    private readonly _adminMinioService: MinioSevrice,
  ) {}

  async createClinics(
    createClinicsDto: CreateClinicsDto,
  ): Promise<ClinicEntity> {
    const serviceItemsPromises = createClinicsDto.service_items_ids.map(
      async (el) => {
        return await this._adminServiceItemsRepository.findById(el);
      },
    );

    const serviceItems = await Promise.all(serviceItemsPromises);
    return this._adminClinicsRepository.saveClinic(
      createClinicsDto,
      serviceItems,
    );
  }

  async updateClinics(
    updateClinicsDto: UpdateClinicsDto,
    id: number,
  ): Promise<ClinicEntity> {
    const clinic = await this._adminClinicsRepository.findById(id);
    if (!clinic) {
      throw new Error('Clinic not found');
    }

    const existingServiceItems = clinic.service_items;
    const existingServiceItemIds = existingServiceItems.map((item) => item.id);

    const newServiceItemIds = updateClinicsDto.service_items_ids;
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

    const updateClinic = await this._adminClinicsRepository.updateClinic(
      id,
      updateClinicsDto,
      serviceItemsToAddEntities,
      serviceItemsToRemove,
    );

    if (updateClinicsDto.images) {
      const diff = clinic.images.filter(
        (item) => !updateClinicsDto.images.includes(item),
      );
      await this._adminMinioService.deleteFilesByLink(diff);
    }
    return updateClinic;
  }

  async listClinics(
    skip: number = 0,
    take: number = 10,
  ): Promise<ListClinicsResponseDto> {
    return this._adminClinicsRepository.listClinic(skip, take);
  }

  async hardDeleteClinic(id: string): Promise<void> {
    return await this._adminClinicsRepository.hardDeleteClinic(id);
  }
}
