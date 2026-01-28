import { Injectable } from '@nestjs/common';
import { HotelsRepository } from '@modules/hotel/repositories';
import { ListHotelsResponseDto } from '@modules/hotel/dto/hotel.dto';
import { HotelTypes } from '@shared/enums';

@Injectable()
export class HotelsService {
  constructor(private readonly _hotelsRepository: HotelsRepository) {}

  async listHotels(
    skip = 0,
    take = 10,
    type: HotelTypes = HotelTypes.bishkek,
  ): Promise<ListHotelsResponseDto> {
    return this._hotelsRepository.listHotel(skip, take, type);
  }
}
