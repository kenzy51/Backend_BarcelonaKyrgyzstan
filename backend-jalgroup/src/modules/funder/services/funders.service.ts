import { Injectable } from '@nestjs/common';
import { FundersRepository } from '@modules/funder/repositories';
import { ListFundersResponseDto } from '@modules/funder/dto';
import { FundersStatuses, FunderTypes } from '@shared/enums';

@Injectable()
export class FundersService {
  constructor(private readonly _FundersRepository: FundersRepository) {}

  async listFunders(
    status: FundersStatuses = FundersStatuses.active,
    type: FunderTypes = FunderTypes.barca_experience,
    skip = 0,
    take = 10,
  ): Promise<ListFundersResponseDto> {
    return this._FundersRepository.listFunder(skip, take, status, type);
  }
}
