import { Injectable } from '@nestjs/common';
import { FinreportsRepository } from '@modules/finreport/repositories';
import { ListFinreportsResponseDto } from '@modules/finreport/dto/finreport.dto';
import { FinreportTypes, QuarterTypes } from '@shared/enums';

@Injectable()
export class FinreportsService {
  constructor(private readonly _finreportsRepository: FinreportsRepository) {}

  async listFinreports(
    skip = 0,
    take = 10,
    type?: FinreportTypes,
    quarter?: QuarterTypes,
    year?: number,
  ): Promise<ListFinreportsResponseDto> {
    return this._finreportsRepository.listFinreport(
      skip,
      take,
      type,
      quarter,
      year,
    );
  }
}
