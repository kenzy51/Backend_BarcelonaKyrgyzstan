import { Injectable } from '@nestjs/common';
import { CampsRepository } from '@modules/camp/repositories';
import { ListCampsResponseDto } from '@modules/camp/dto/camp.dto';
import { CampTypes } from '@shared/enums';

@Injectable()
export class CampsService {
  constructor(private readonly _campsRepository: CampsRepository) {}

  async listCamps(
    skip = 0,
    take = 10,
    type: CampTypes = CampTypes.bishkek,
  ): Promise<ListCampsResponseDto> {
    return this._campsRepository.listCamp(skip, take, type);
  }
}
