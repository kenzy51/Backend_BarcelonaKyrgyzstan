import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { ChampionshipEntity } from '@src/entities';
import { ListChampionshipsResponseDto } from '@src/modules/championship/dto/championship.dto';

@Injectable()
export class ChampionshipsRepository {
  constructor(
    @InjectRepository(ChampionshipEntity)
    private readonly _championshipRepository: Repository<ChampionshipEntity>,
  ) {}

  async listChampionship(
    skip: number,
    take: number,
  ): Promise<ListChampionshipsResponseDto> {
    const [championship, amount] =
      await this._championshipRepository.findAndCount({
        skip,
        take,
        relations: ['service_items'],
      });
    return {
      amount,
      items: championship,
    };
  }

  async findById(id: number): Promise<ChampionshipEntity> {
    return this._championshipRepository.findOne({
      where: { id },
      relations: ['service_items'],
    });
  }
}
