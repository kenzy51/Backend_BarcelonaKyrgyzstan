import { Injectable } from '@nestjs/common';
import { CafesRepository } from '@modules/cafe/repositories';
import { ListCafesResponseDto } from '@modules/cafe/dto/cafe.dto';
import { CafeTypes } from '@shared/enums';

@Injectable()
export class CafesService {
  constructor(private readonly _cafesRepository: CafesRepository) {}

  async listCafes(
    skip = 0,
    take = 10,
    type: CafeTypes = CafeTypes.bishkek,
  ): Promise<ListCafesResponseDto> {
    return this._cafesRepository.listCafe(skip, take, type);
  }
}
