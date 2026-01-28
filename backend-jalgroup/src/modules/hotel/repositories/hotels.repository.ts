import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { HotelEntity } from '@src/entities';
import { ListHotelsResponseDto } from '@src/modules/hotel/dto/hotel.dto';
import { HotelTypes } from '@shared/enums';

@Injectable()
export class HotelsRepository {
  constructor(
    @InjectRepository(HotelEntity)
    private readonly _hotelRepository: Repository<HotelEntity>,
  ) {}

  async listHotel(
    skip: number,
    take: number,
    hotel_type: HotelTypes,
  ): Promise<ListHotelsResponseDto> {
    const [hotel, amount] = await this._hotelRepository.findAndCount({
      skip,
      take,
      relations: ['service_items'],
      where: { hotel_type },
    });
    return {
      amount,
      items: hotel,
    };
  }

  async findById(id: number): Promise<HotelEntity> {
    return this._hotelRepository.findOne({
      where: { id },
      relations: ['service_items'],
    });
  }
}
