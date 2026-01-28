import { Injectable } from '@nestjs/common';
import { BannersRepository } from '@modules/banner/repositories';
import { ListBannersResponseDto } from '@modules/banner/dto/banner.dto';
import { BannerTypes } from '@shared/enums';

@Injectable()
export class BannersService {
  constructor(private readonly _bannersRepository: BannersRepository) {}

  async listBanners(
    skip = 0,
    take = 10,
    banner_type?: BannerTypes,
  ): Promise<ListBannersResponseDto> {
    return this._bannersRepository.listBanner(skip, take, banner_type);
  }
}
