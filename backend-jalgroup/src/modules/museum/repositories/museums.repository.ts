import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { MuseumEntity } from '@src/entities';
import { ListMuseumsResponseDto } from '@src/modules/museum/dto/museum.dto';
import { MuseumTypes } from '@shared/enums';

@Injectable()
export class MuseumsRepository {
  constructor(
    @InjectRepository(MuseumEntity)
    private readonly _museumRepository: Repository<MuseumEntity>,
  ) {}

  async listMuseum(
    skip: number,
    take: number,
    museum_type: MuseumTypes,
  ): Promise<ListMuseumsResponseDto> {
    const [museum, amount] = await this._museumRepository.findAndCount({
      skip,
      take,
      relations: ['service_items'],
      where: { museum_type },
      order: { createdAt: -1 },
    });
    return {
      amount,
      items: museum,
    };
  }

  async findById(id: number): Promise<MuseumEntity> {
    return this._museumRepository.findOne({
      where: { id },
      relations: ['service_items'],
    });
  }
}
