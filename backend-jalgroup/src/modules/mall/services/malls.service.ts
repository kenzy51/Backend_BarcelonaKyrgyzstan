import { Injectable } from '@nestjs/common';
import { MallsRepository } from '@modules/mall/repositories';
import { ListMallsResponseDto } from '@modules/mall/dto/mall.dto';
import { MallTypes } from '@shared/enums';

@Injectable()
export class MallsService {
  constructor(private readonly _mallsRepository: MallsRepository) {}

  async listMalls(
    skip = 0,
    take = 10,
    type: MallTypes = MallTypes.bishkek,
  ): Promise<ListMallsResponseDto> {
    return this._mallsRepository.listMall(skip, take, type);
  }
}
