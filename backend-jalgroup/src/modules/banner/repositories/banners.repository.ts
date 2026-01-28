import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { BannerEntity } from '@src/entities';
import { ListBannersResponseDto } from '@src/modules/banner/dto/banner.dto';
import { BannerTypes } from '@shared/enums';

@Injectable()
export class BannersRepository {
  constructor(
    @InjectRepository(BannerEntity)
    private readonly _bannerRepository: Repository<BannerEntity>,
  ) {}

  async listBanner(
    skip: number,
    take: number,
    banner_type: BannerTypes,
  ): Promise<ListBannersResponseDto> {
    const [banner, amount] = await this._bannerRepository.findAndCount({
      skip,
      take,
      where: { banner_type },
      order: { updatedAt: 'DESC' },
    });
    return {
      amount,
      items: banner,
    };
  }

  async findById(id: number): Promise<BannerEntity> {
    return this._bannerRepository.findOne({
      where: { id },
    });
  }
}
