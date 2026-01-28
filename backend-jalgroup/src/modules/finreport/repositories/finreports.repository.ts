import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { FinreportEntity } from '@src/entities';
import { ListFinreportsResponseDto } from '@src/modules/finreport/dto/finreport.dto';
import { FinreportTypes, QuarterTypes } from '@shared/enums';

@Injectable()
export class FinreportsRepository {
  constructor(
    @InjectRepository(FinreportEntity)
    private readonly _finreportRepository: Repository<FinreportEntity>,
  ) {}

  async listFinreport(
    skip: number,
    take: number,
    finreport_type?: FinreportTypes,
    quarter_type?: QuarterTypes,
    year?: number,
  ): Promise<ListFinreportsResponseDto> {
    const [finreport, amount] = await this._finreportRepository.findAndCount({
      skip,
      take,
      where: { finreport_type, quarter_type, year },
      order: { createdAt: -1 },
    });
    return {
      amount,
      items: finreport,
    };
  }

  async findById(id: number): Promise<FinreportEntity> {
    return this._finreportRepository.findOne({
      where: { id },
    });
  }
}
