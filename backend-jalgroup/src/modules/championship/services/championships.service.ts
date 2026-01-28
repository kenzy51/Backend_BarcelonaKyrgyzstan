import { Injectable } from '@nestjs/common';
import { ChampionshipsRepository } from '@modules/championship/repositories';
import { ListChampionshipsResponseDto } from '@modules/championship/dto/championship.dto';

@Injectable()
export class ChampionshipsService {
  constructor(
    private readonly _championshipsRepository: ChampionshipsRepository,
  ) {}

  async listChampionships(
    skip = 0,
    take = 10,
  ): Promise<ListChampionshipsResponseDto> {
    return this._championshipsRepository.listChampionship(skip, take);
  }
}
