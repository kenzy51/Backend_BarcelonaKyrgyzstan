import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { ApartmentEntity } from '@src/entities';
import { ListApartmentsResponseDto } from '@src/modules/apartment/dto/apartment.dto';
import { ApartmentTypes } from '@shared/enums';

@Injectable()
export class ApartmentsRepository {
  constructor(
    @InjectRepository(ApartmentEntity)
    private readonly _apartmentRepository: Repository<ApartmentEntity>,
  ) {}

  async listApartment(
    skip: number,
    take: number,
    type: ApartmentTypes,
  ): Promise<ListApartmentsResponseDto> {
    const [apartment, amount] = await this._apartmentRepository.findAndCount({
      skip,
      take,
      where: { type },
    });
    return {
      amount,
      items: apartment,
    };
  }

  async findById(id: number): Promise<ApartmentEntity> {
    return this._apartmentRepository.findOneBy({ id });
  }
}
