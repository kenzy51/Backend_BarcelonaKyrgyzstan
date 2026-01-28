import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { CafeEntity } from '@src/entities';
import { ListCafesResponseDto } from '@src/modules/cafe/dto/cafe.dto';
import { CafeTypes } from '@shared/enums';

@Injectable()
export class CafesRepository {
  constructor(
    @InjectRepository(CafeEntity)
    private readonly _cafeRepository: Repository<CafeEntity>,
  ) {}

  async listCafe(
    skip: number,
    take: number,
    cafe_type: CafeTypes,
  ): Promise<ListCafesResponseDto> {
    const [cafe, amount] = await this._cafeRepository.findAndCount({
      skip,
      take,
      where: { cafe_type },
      relations: ['service_items'],
      order: { createdAt: -1 },
    });
    return {
      amount,
      items: cafe,
    };
  }

  async findById(id: number): Promise<CafeEntity> {
    return this._cafeRepository.findOne({
      where: { id },
      relations: ['service_items'],
    });
  }
}
