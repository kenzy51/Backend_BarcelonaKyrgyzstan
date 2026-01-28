import { Injectable } from '@nestjs/common';
import { KindergartensRepository } from '@modules/kindergarten/repositories';
import { ListKindergartensResponseDto } from '@modules/kindergarten/dto/kindergarten.dto';
import { KindergartenTypes } from '@shared/enums';

@Injectable()
export class KindergartensService {
  constructor(
    private readonly _kindergartensRepository: KindergartensRepository,
  ) {}

  async listKindergartens(
    skip = 0,
    take = 10,
    type: KindergartenTypes = KindergartenTypes.bishkek,
  ): Promise<ListKindergartensResponseDto> {
    return this._kindergartensRepository.listKindergarten(skip, take, type);
  }
}
