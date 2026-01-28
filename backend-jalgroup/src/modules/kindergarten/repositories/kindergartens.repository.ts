import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { KindergartenEntity } from '@src/entities';
import { ListKindergartensResponseDto } from '@src/modules/kindergarten/dto/kindergarten.dto';
import { KindergartenTypes } from '@shared/enums';

@Injectable()
export class KindergartensRepository {
  constructor(
    @InjectRepository(KindergartenEntity)
    private readonly _kindergartenRepository: Repository<KindergartenEntity>,
  ) {}

  async listKindergarten(
    skip: number,
    take: number,
    kindergarten_type: KindergartenTypes,
  ): Promise<ListKindergartensResponseDto> {
    const [kindergarten, amount] =
      await this._kindergartenRepository.findAndCount({
        skip,
        take,
        where: { kindergarten_type },
      });
    return {
      amount,
      items: kindergarten,
    };
  }

  async findById(id: number): Promise<KindergartenEntity> {
    return this._kindergartenRepository.findOneBy({ id });
  }
}
