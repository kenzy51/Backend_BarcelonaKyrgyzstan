import { Injectable } from '@nestjs/common';
import { SocialNetworksRepository } from '@modules/social-network/repositories';
import { ListSocialNetworksResponseDto } from '@modules/social-network/dto/social-network.dto';
import { SNTypes, SocialNetworkTypes } from '@shared/enums';

@Injectable()
export class SocialNetworksService {
  constructor(
    private readonly _socialNetworksRepository: SocialNetworksRepository,
  ) {}

  async listSocialNetworks(
    skip = 0,
    take = 10,
    social_network_type?: SocialNetworkTypes,
    type?: SNTypes,
  ): Promise<ListSocialNetworksResponseDto> {
    return this._socialNetworksRepository.listSocialNetwork(
      skip,
      take,
      social_network_type,
      type,
    );
  }
}
