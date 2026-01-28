import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { SocialNetworkEntity } from '@src/entities';
import { ListSocialNetworksResponseDto } from '@src/modules/social-network/dto/social-network.dto';
import { SNTypes, SocialNetworkTypes } from '@shared/enums';

@Injectable()
export class SocialNetworksRepository {
  constructor(
    @InjectRepository(SocialNetworkEntity)
    private readonly _socialNetworkRepository: Repository<SocialNetworkEntity>,
  ) {}

  async listSocialNetwork(
    skip: number,
    take: number,
    social_network_type?: SocialNetworkTypes,
    type?: SNTypes,
  ): Promise<ListSocialNetworksResponseDto> {
    const [socialNetwork, amount] =
      await this._socialNetworkRepository.findAndCount({
        skip,
        take,
        where: { social_network_type, type },
      });
    return {
      amount,
      items: socialNetwork,
    };
  }

  async findById(id: number): Promise<SocialNetworkEntity> {
    return this._socialNetworkRepository.findOneBy({ id });
  }
}
