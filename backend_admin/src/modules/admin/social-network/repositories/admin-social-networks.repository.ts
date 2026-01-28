import { Injectable } from '@nestjs/common';
import { FindOptionsWhere, Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { SocialNetworkEntity } from '@src/entities';
import {
  CreateSocialNetworksDto,
  ListSocialNetworksResponseDto,
  UpdateSocialNetworksDto,
} from '@src/modules/admin/social-network/dto/admin.social-network.dto';
import {
  SNTypes,
  SocialNetworkStatuses,
  SocialNetworkTypes,
} from '@shared/enums';

@Injectable()
export class AdminSocialNetworksRepository {
  constructor(
    @InjectRepository(SocialNetworkEntity)
    private readonly _socialNetworkRepository: Repository<SocialNetworkEntity>,
  ) {}

  async findByTitle(title: string): Promise<SocialNetworkEntity> {
    return this._socialNetworkRepository.findOneBy({ title });
  }

  async saveSocialNetwork(
    createSocialNetworkDto: CreateSocialNetworksDto,
  ): Promise<SocialNetworkEntity> {
    return this._socialNetworkRepository.save({
      ...createSocialNetworkDto,
      status: SocialNetworkStatuses.active,
    });
  }

  async updateSocialNetwork(
    id: number,
    updateSocialNetworkDto: UpdateSocialNetworksDto,
  ): Promise<SocialNetworkEntity> {
    const data = { ...updateSocialNetworkDto, updatedAt: new Date() };
    await this._socialNetworkRepository.update(id, {
      ...data,
    });
    return this.findById(id);
  }

  async findSocialNetwork(findOptions: FindOptionsWhere<SocialNetworkEntity>) {
    return this._socialNetworkRepository.findOne({ where: findOptions });
  }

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
        order: { createdAt: 'DESC' },
      });
    return {
      amount,
      items: socialNetwork,
    };
  }

  async findById(id: number): Promise<SocialNetworkEntity> {
    return this._socialNetworkRepository.findOneBy({ id });
  }

  async hardDeleteSocialNetwork(id: number): Promise<void> {
    await this._socialNetworkRepository.delete(id);
  }
}
