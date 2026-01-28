import { Injectable } from '@nestjs/common';
import { AdminMallsRepository } from '@src/modules/admin/mall/repositories';
import {
  CreateMallsDto,
  ListMallsResponseDto,
  UpdateMallsDto,
} from '@src/modules/admin/mall/dto/admin.mall.dto';
import { MallEntity, ServiceItemEntity } from '@src/entities';
import { MallTypes } from '@shared/enums';
import { AdminServiceItemsRepository } from '@modules/admin/service-item/repositories';
import { MinioSevrice } from '@src/modules/core/minio/minio.service';
import { getFileName } from '@utils/file.utils';

@Injectable()
export class AdminMallsService {
  constructor(
    private readonly _adminMallsRepository: AdminMallsRepository,
    private readonly _adminServiceItemsRepository: AdminServiceItemsRepository,
    private readonly _adminMinioService: MinioSevrice,
  ) {}

  async createMalls(createMallsDto: CreateMallsDto): Promise<MallEntity> {
    const serviceItemsPromises = createMallsDto.service_items_ids.map(
      async (el) => {
        return await this._adminServiceItemsRepository.findById(el);
      },
    );

    const serviceItems = await Promise.all(serviceItemsPromises);
    return this._adminMallsRepository.saveMall(createMallsDto, serviceItems);
  }

  async updateMalls(
    updateMallsDto: UpdateMallsDto,
    id: number,
  ): Promise<MallEntity> {
    let serviceItems: ServiceItemEntity[];
    if (updateMallsDto.service_items_ids.length) {
      const serviceItemsPromises = updateMallsDto.service_items_ids.map(
        async (el) => {
          return await this._adminServiceItemsRepository.findById(el);
        },
      );

      serviceItems = await Promise.all(serviceItemsPromises);
    }
    return await this._adminMallsRepository.updateMall(
      id,
      updateMallsDto,
      serviceItems,
    );
  }

  async listMalls(
    skip: number = 0,
    take: number = 10,
    type: MallTypes = MallTypes.bishkek,
  ): Promise<ListMallsResponseDto> {
    return this._adminMallsRepository.listMall(skip, take, type);
  }

  async hardDeleteMall(id: string): Promise<void> {
    const mall = await this._adminMallsRepository.findById(Number(id));
    await this._adminMallsRepository.hardDeleteMall(id);
    for (const item of mall.images) {
      const file = getFileName(item);
      await this._adminMinioService.deleteFile({ file });
    }
  }
}
