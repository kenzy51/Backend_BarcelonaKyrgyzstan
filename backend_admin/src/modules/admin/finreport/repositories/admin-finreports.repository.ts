import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { FinreportEntity } from '@src/entities';
import {
  CreateFinreportsDto,
  ListFinreportsResponseDto,
  UpdateFinreportsDto,
} from '@src/modules/admin/finreport/dto/admin.finreport.dto';
import { FinreportTypes, QuarterTypes } from '@shared/enums';

@Injectable()
export class AdminFinreportsRepository {
  constructor(
    @InjectRepository(FinreportEntity)
    private readonly _finreportRepository: Repository<FinreportEntity>,
  ) {}

  async findByTitle(title: string): Promise<FinreportEntity> {
    return this._finreportRepository.findOne({
      where: { title: { ru: title } },
    });
  }

  async saveFinreport(
    createFinreportDto: CreateFinreportsDto,
  ): Promise<FinreportEntity> {
    return this._finreportRepository.save({
      ...createFinreportDto,
    });
  }

  async updateFinreport(
    id: number,
    updateFinreportDto: UpdateFinreportsDto,
  ): Promise<FinreportEntity> {
    await this._finreportRepository.update(id, {
      ...updateFinreportDto,
    });
    return this.findById(id);
  }

  async listFinreport(
    skip: number,
    take: number,
    finreport_type?: FinreportTypes,
    quarter_type?: QuarterTypes,
    year?: number,
    title?: string,
  ): Promise<ListFinreportsResponseDto> {
    const builder = this._finreportRepository.createQueryBuilder('finreport');

    if (title) {
      const regex = new RegExp(
        title.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&'),
        'i',
      );
      builder.andWhere("LOWER(finreport.title ->> 'ru') ~ :regex", {
        regex: regex.source.toLowerCase(),
      });
    }
    if (finreport_type) {
      builder.andWhere({ finreport_type });
    }

    if (quarter_type) {
      builder.andWhere({ quarter_type });
    }
    if (year) {
      builder.andWhere({ year });
    }
    const [finreport, amount] = await builder
      .skip(skip)
      .take(take)
      .orderBy('finreport.createdAt', 'DESC')
      .getManyAndCount();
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

  async find() {
    return await this._finreportRepository.find();
  }

  async hardDeleteFinreport(id: string): Promise<void> {
    await this._finreportRepository.delete(id);
  }
}
