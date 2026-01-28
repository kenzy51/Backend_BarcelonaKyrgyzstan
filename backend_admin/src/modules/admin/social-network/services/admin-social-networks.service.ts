import { ConflictException, Injectable } from '@nestjs/common';
import { AdminSocialNetworksRepository } from '@modules/admin/social-network/repositories';
import {
  CreateSocialNetworksDto,
  ListSocialNetworksResponseDto,
  UpdateSocialNetworksDto,
} from '@modules/admin/social-network/dto/admin.social-network.dto';
import { SocialNetworkEntity } from '@src/entities';
import { SNTypes, SocialNetworkTypes } from '@shared/enums';

@Injectable()
export class AdminSocialNetworksService {
  constructor(
    private readonly _adminSocialNetworksRepository: AdminSocialNetworksRepository,
  ) {}

  async createSocialNetworks(
    createSocialNetworksDto: CreateSocialNetworksDto,
  ): Promise<SocialNetworkEntity> {
    const check = await this._adminSocialNetworksRepository.findSocialNetwork({
      type: createSocialNetworksDto.type,
      social_network_type: createSocialNetworksDto.social_network_type,
    });
    if (check) {
      throw new ConflictException(
        `The "${check.social_network_type}" social network already exists for "${check.type}"`,
      );
    } else {
      return this._adminSocialNetworksRepository.saveSocialNetwork(
        createSocialNetworksDto,
      );
    }
  }

  async updateSocialNetworks(
    updateSocialNetworksDto: UpdateSocialNetworksDto,
    id: number,
  ): Promise<SocialNetworkEntity> {
    return await this._adminSocialNetworksRepository.updateSocialNetwork(
      id,
      updateSocialNetworksDto,
    );
  }

  async listSocialNetworks(
    skip: number = 0,
    take: number = 10,
    social_network_type?: SocialNetworkTypes,
    type?: SNTypes,
  ): Promise<ListSocialNetworksResponseDto> {
    return this._adminSocialNetworksRepository.listSocialNetwork(
      skip,
      take,
      social_network_type,
      type,
    );
  }

  async hardDeleteSocialNetworks(id: number): Promise<void> {
    return await this._adminSocialNetworksRepository.hardDeleteSocialNetwork(
      id,
    );
  }
}
