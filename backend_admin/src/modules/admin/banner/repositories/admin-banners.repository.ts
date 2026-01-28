import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { BannerEntity, ServiceItemEntity } from '@src/entities';
import {
  CreateBannersDto,
  ListBannersResponseDto,
  UpdateBannersDto,
} from '@src/modules/admin/banner/dto/admin.banner.dto';
import { BannerTypes } from '@shared/enums';

@Injectable()
export class AdminBannersRepository {
  constructor(
    @InjectRepository(BannerEntity)
    private readonly _bannerRepository: Repository<BannerEntity>,
    @InjectRepository(ServiceItemEntity)
    private readonly _serviceItemRepository: Repository<ServiceItemEntity>,
  ) {}

  async findByTitle(title: string): Promise<BannerEntity> {
    return this._bannerRepository.findOneBy({ title });
  }

  async saveBanner(createBannerDto: CreateBannersDto): Promise<BannerEntity> {
    return this._bannerRepository.save({
      ...createBannerDto,
    });
  }

  async updateBanner(
    id: number,
    updateBannerDto: UpdateBannersDto,
  ): Promise<BannerEntity> {
    const data = { ...updateBannerDto, updatedAt: new Date() };
    await this._bannerRepository.update(id, {
      ...data,
    });
    return this.findById(id);
  }

  async listBanner(
    skip: number,
    take: number,
    banner_type?: BannerTypes,
  ): Promise<ListBannersResponseDto> {
    const [banner, amount] = await this._bannerRepository.findAndCount({
      skip,
      take,
      where: { banner_type },
      order: { createdAt: 'DESC' },
    });
    return {
      amount,
      items: banner,
    };
  }

  async findById(id: number): Promise<BannerEntity> {
    return this._bannerRepository.findOneBy({ id });
  }

  async hardDeleteBanner(id: string): Promise<void> {
    await this._bannerRepository.delete(id);
  }
}
