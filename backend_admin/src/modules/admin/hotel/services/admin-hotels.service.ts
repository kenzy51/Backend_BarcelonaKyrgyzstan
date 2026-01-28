import { Injectable } from '@nestjs/common';
import { AdminHotelsRepository } from '@src/modules/admin/hotel/repositories';
import {
  CreateHotelsDto,
  ListHotelsResponseDto,
  UpdateHotelsDto,
} from '@src/modules/admin/hotel/dto/admin.hotel.dto';
import { HotelEntity, ServiceItemEntity } from '@src/entities';
import { HotelTypes } from '@shared/enums';
import { AdminServiceItemsRepository } from '@modules/admin/service-item/repositories';
import { getFileName } from '@utils/index';
import { MinioSevrice } from '@src/modules/core/minio/minio.service';

@Injectable()
export class AdminHotelsService {
  constructor(
    private readonly _adminHotelsRepository: AdminHotelsRepository,
    private readonly _adminServiceItemsRepository: AdminServiceItemsRepository,
    private readonly _adminMinioService: MinioSevrice,
  ) {}

  async createHotels(createHotelsDto: CreateHotelsDto): Promise<HotelEntity> {
    const serviceItemsPromises = createHotelsDto.service_items_ids.map(
      async (el) => {
        return await this._adminServiceItemsRepository.findById(el);
      },
    );

    const serviceItems = await Promise.all(serviceItemsPromises);
    return this._adminHotelsRepository.saveHotel(createHotelsDto, serviceItems);
  }

  async updateHotels(
    updateHotelsDto: UpdateHotelsDto,
    id: number,
  ): Promise<HotelEntity> {
    let serviceItems: ServiceItemEntity[];
    if (updateHotelsDto.service_items_ids.length) {
      const serviceItemsPromises = updateHotelsDto.service_items_ids.map(
        async (el) => {
          return await this._adminServiceItemsRepository.findById(el);
        },
      );

      serviceItems = await Promise.all(serviceItemsPromises);
    }
    return await this._adminHotelsRepository.updateHotel(
      id,
      updateHotelsDto,
      serviceItems,
    );
  }

  async listHotels(
    skip: number = 0,
    take: number = 10,
    type: HotelTypes = HotelTypes.bishkek,
  ): Promise<ListHotelsResponseDto> {
    return this._adminHotelsRepository.listHotel(skip, take, type);
  }

  async hardDeleteHotel(id: string): Promise<void> {
    const hotel = await this._adminHotelsRepository.findById(Number(id));
    await this._adminHotelsRepository.hardDeleteHotel(id);
    for (const item of hotel.images) {
      const file = getFileName(item);
      await this._adminMinioService.deleteFile({ file });
    }
  }
}
