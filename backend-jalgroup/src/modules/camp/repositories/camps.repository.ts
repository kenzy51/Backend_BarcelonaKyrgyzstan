import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CampEntity } from '@src/entities';
import { ListCampsResponseDto } from '@src/modules/camp/dto/camp.dto';
import { CampTypes } from '@shared/enums';

@Injectable()
export class CampsRepository {
  constructor(
    @InjectRepository(CampEntity)
    private readonly _campRepository: Repository<CampEntity>,
  ) {}

  async listCamp(
    skip: number,
    take: number,
    camp_type: CampTypes,
  ): Promise<ListCampsResponseDto> {
    const [camp, amount] = await this._campRepository.findAndCount({
      skip,
      take,
      where: { camp_type },
      relations: ['service_items'],
      order: { createdAt: -1 },
    });
    return {
      amount,
      items: camp,
    };
  }

  async findById(id: number): Promise<CampEntity> {
    return this._campRepository.findOne({
      where: { id },
      relations: ['service_items'],
    });
  }
}
