import { Injectable } from '@nestjs/common';
import { MuseumsRepository } from '@modules/museum/repositories';
import { ListMuseumsResponseDto } from '@modules/museum/dto/museum.dto';
import { MuseumTypes } from '@shared/enums';

@Injectable()
export class MuseumsService {
  constructor(private readonly _museumsRepository: MuseumsRepository) {}

  async listMuseums(
    skip = 0,
    take = 10,
    type: MuseumTypes = MuseumTypes.bishkek,
  ): Promise<ListMuseumsResponseDto> {
    return this._museumsRepository.listMuseum(skip, take, type);
  }
}
