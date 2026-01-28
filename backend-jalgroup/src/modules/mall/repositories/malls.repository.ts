import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { MallEntity } from '@src/entities';
import { ListMallsResponseDto } from '@src/modules/mall/dto/mall.dto';
import { MallTypes } from '@shared/enums';

@Injectable()
export class MallsRepository {
  constructor(
    @InjectRepository(MallEntity)
    private readonly _mallRepository: Repository<MallEntity>,
  ) {}

  async listMall(
    skip: number,
    take: number,
    mall_type: MallTypes,
  ): Promise<ListMallsResponseDto> {
    const [mall, amount] = await this._mallRepository.findAndCount({
      skip,
      take,
      relations: ['service_items'],
      where: { mall_type },
    });
    return {
      amount,
      items: mall,
    };
  }

  async findById(id: number): Promise<MallEntity> {
    return this._mallRepository.findOne({
      where: { id },
      relations: ['service_items'],
    });
  }
}
