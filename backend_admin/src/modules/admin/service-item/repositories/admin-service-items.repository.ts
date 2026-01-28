import { Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { ServiceItemEntity } from '@src/entities';
import {
  CreateServiceItemsDto,
  ListServiceItemsResponseDto,
  UpdateServiceItemsDto,
} from '@src/modules/admin/service-item/dto/admin.service-item.dto';
import { AdminBannersRepository } from '@modules/admin/banner/repositories';
import { BannerDTO } from '../../banner/dto';
import { AdminVideosRepository } from '@modules/admin/video/repositories';
import { ServiceItemTypes } from '@shared/enums';

@Injectable()
export class AdminServiceItemsRepository {
  constructor(
    @InjectRepository(ServiceItemEntity)
    private readonly _serviceItemRepository: Repository<ServiceItemEntity>,
    private readonly _adminBannersRepository: AdminBannersRepository,
    private readonly _adminVideosRepository: AdminVideosRepository,
  ) {}

  async saveServiceItem(
    service_item: CreateServiceItemsDto,
  ): Promise<ServiceItemEntity> {
    const { banners, ...dto } = service_item;
    const ruBanner = await this._adminBannersRepository.findById(banners.ruId);
    if (!ruBanner) throw new NotFoundException('Banner не найден (ru)');
    const enBanner = await this._adminBannersRepository.findById(banners.enId);
    if (!enBanner) throw new NotFoundException('Banner не найден (en)');
    const kyBanner = await this._adminBannersRepository.findById(banners.kyId);
    if (!kyBanner) throw new NotFoundException('Banner не найден (ky)');
    await Promise.all([ruBanner, enBanner, kyBanner]);

    const bannersDTO: BannerDTO = { ru: ruBanner, en: enBanner, ky: kyBanner };
    return this._serviceItemRepository.save({
      banners: bannersDTO,
      ...dto,
    });
  }

  async updateServiceItem(
    id: number,
    updateServiceItemDto: UpdateServiceItemsDto,
  ): Promise<ServiceItemEntity> {
    const { banners, ...dto } = updateServiceItemDto;
    const data: any = { ...dto, updatedAt: new Date() };
    if (banners) {
      const ruBanner = await this._adminBannersRepository.findById(
        banners.ruId,
      );
      if (!ruBanner) throw new NotFoundException('Banner не найден (ru)');
      const enBanner = await this._adminBannersRepository.findById(
        banners.enId,
      );
      if (!enBanner) throw new NotFoundException('Banner не найден (en)');
      const kyBanner = await this._adminBannersRepository.findById(
        banners.kyId,
      );
      if (!kyBanner) throw new NotFoundException('Banner не найден (ky)');
      await Promise.all([ruBanner, enBanner, kyBanner]);

      data.banners = { ru: ruBanner, en: enBanner, ky: kyBanner };
    }
    await this._serviceItemRepository.update(id, {
      ...data,
    });
    return this.findById(id);
  }

  async listServiceItem(
    skip: number,
    take: number,
    service_item_type?: ServiceItemTypes,
  ): Promise<ListServiceItemsResponseDto> {
    const [serviceItem, amount] =
      await this._serviceItemRepository.findAndCount({
        skip,
        take,
        where: { service_item_type },
        order: { createdAt: 'DESC' },
      });
    return {
      amount,
      items: serviceItem,
    };
  }

  async findById(id: number): Promise<ServiceItemEntity> {
    return this._serviceItemRepository.findOneBy({ id });
  }

  async hardDeleteServiceItem(id: string): Promise<void> {
    await this._serviceItemRepository.delete(id);
  }

  async find() {
    return await this._serviceItemRepository.find();
  }
}
