import { Injectable } from '@nestjs/common';
import { ApartmentsRepository } from '@modules/apartment/repositories';
import { ListApartmentsResponseDto } from '@modules/apartment/dto/apartment.dto';
import { ApartmentTypes } from '@shared/enums';

@Injectable()
export class ApartmentsService {
  constructor(private readonly _apartmentsRepository: ApartmentsRepository) {}

  async listApartments(
    skip = 0,
    take = 10,
    type: ApartmentTypes,
  ): Promise<ListApartmentsResponseDto> {
    return this._apartmentsRepository.listApartment(skip, take, type);
  }
}
