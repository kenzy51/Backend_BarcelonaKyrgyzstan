import { Injectable } from '@nestjs/common';
import { AdminBannersRepository } from '@modules/admin/banner/repositories';
import {
  CreateBannersDto,
  ListBannersResponseDto,
  UpdateBannersDto,
} from '@modules/admin/banner/dto/admin.banner.dto';
import { BannerEntity } from '@src/entities';
import { BannerTypes } from '@shared/enums';
import { MinioSevrice } from '@src/modules/core/minio/minio.service';

@Injectable()
export class AdminBannersService {
  constructor(
    private readonly _adminBannersRepository: AdminBannersRepository,
    private readonly _adminMinioService: MinioSevrice,
  ) {}

  async createBanners(
    createBannersDto: CreateBannersDto,
  ): Promise<BannerEntity> {
    return this._adminBannersRepository.saveBanner(createBannersDto);
  }

  async updateBanners(
    updateBannersDto: UpdateBannersDto,
    id: number,
  ): Promise<BannerEntity> {
    const banner = await this._adminBannersRepository.findById(id);
    const updateBanner = await this._adminBannersRepository.updateBanner(
      id,
      updateBannersDto,
    );
    if (updateBannersDto.banner && banner.banner !== updateBannersDto.banner) {
      await this._adminMinioService.deleteFilesByLink(banner.banner);
    }
    return updateBanner;
  }

  async listBanners(
    skip: number = 0,
    take: number = 10,
    banner_type?: BannerTypes,
  ): Promise<ListBannersResponseDto> {
    return this._adminBannersRepository.listBanner(skip, take, banner_type);
  }

  async hardDeleteBanner(id: string): Promise<void> {
    const banner = await this._adminBannersRepository.findById(Number(id));
    await this._adminBannersRepository.hardDeleteBanner(id);
    await this._adminMinioService.deleteFilesByLink(banner.banner);
  }
}
