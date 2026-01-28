import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { FunderEntity } from '@src/entities';
import { ListFundersResponseDto } from '@src/modules/funder/dto';
import { FundersStatuses, FunderTypes } from '@shared/enums';

@Injectable()
export class FundersRepository {
  constructor(
    @InjectRepository(FunderEntity)
    private readonly _funderRepository: Repository<FunderEntity>,
  ) {}

  async listFunder(
    skip: number,
    take: number,
    status: FundersStatuses,
    funder_type: FunderTypes,
  ): Promise<ListFundersResponseDto> {
    const [funder, amount] = await this._funderRepository.findAndCount({
      skip,
      take,
      where: { status, funder_type },
    });
    return {
      amount,
      items: funder,
    };
  }

  async findById(id: number): Promise<FunderEntity> {
    return this._funderRepository.findOneBy({ id });
  }
}
