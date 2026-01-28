import { Injectable } from '@nestjs/common';
import { ClinicsRepository } from '@modules/clinic/repositories';
import { ListClinicsResponseDto } from '@modules/clinic/dto/clinic.dto';

@Injectable()
export class ClinicsService {
  constructor(private readonly _clinicsRepository: ClinicsRepository) {}

  async listClinics(skip = 0, take = 10): Promise<ListClinicsResponseDto> {
    return this._clinicsRepository.listClinic(skip, take);
  }
}
