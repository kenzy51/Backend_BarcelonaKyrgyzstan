import { Injectable } from '@nestjs/common';
import {
  GetServicesBishkekResponseDto,
  GetServicesJalalAbadResponseDto,
} from '@modules/services/dto/service.dto';
import { CafeTypes, CampTypes, MuseumTypes, ServiceTypes } from '@shared/enums';
import { CafesRepository } from '@modules/cafe/repositories';
import { CampsRepository } from '@modules/camp/repositories';
import { MuseumsRepository } from '@modules/museum/repositories';
import { ClinicsRepository } from '@modules/clinic/repositories';
import { ChampionshipsRepository } from '@modules/championship/repositories';

@Injectable()
export class ServicesService {
  constructor(
    private readonly _cafesRepository: CafesRepository,
    private readonly _campsRepository: CampsRepository,
    private readonly _museumsRepository: MuseumsRepository,
    private readonly _clinicsRepository: ClinicsRepository,
    private readonly _championshipsRepository: ChampionshipsRepository,
  ) {}

  async getServices(
    type: ServiceTypes = ServiceTypes.bishkek,
  ): Promise<GetServicesBishkekResponseDto | GetServicesJalalAbadResponseDto> {
    let result: GetServicesBishkekResponseDto | GetServicesJalalAbadResponseDto;
    if (type === ServiceTypes.bishkek) {
      const cafePromise = await this._cafesRepository.listCafe(
        0,
        1,
        CafeTypes.bishkek,
      );
      const campPromise = await this._campsRepository.listCamp(
        0,
        1,
        CampTypes.bishkek,
      );
      const museumPromise = await this._museumsRepository.listMuseum(
        0,
        1,
        MuseumTypes.bishkek,
      );
      const clinicPromise = await this._clinicsRepository.listClinic(0, 1);
      const championshipsPromise =
        await this._championshipsRepository.listChampionship(0, 1);
      const [cafe, camp, museum, clinic, championship] = await Promise.all([
        cafePromise,
        campPromise,
        museumPromise,
        clinicPromise,
        championshipsPromise,
      ]);

      result = {
        cafe: cafe.items[0],
        camp: camp.items[0],
        museum: museum.items[0],
        clinic: clinic.items[0],
        championship: championship.items[0],
      };
    } else if (type === ServiceTypes.jalal_abad) {
      const cafePromise = await this._cafesRepository.listCafe(
        0,
        1,
        CafeTypes.jalal_abad,
      );
      const campPromise = await this._campsRepository.listCamp(
        0,
        1,
        CampTypes.bishkek,
      );
      const clinicPromise = await this._clinicsRepository.listClinic(0, 1);
      const championshipsPromise =
        await this._championshipsRepository.listChampionship(0, 1);
      const [cafe, camp, clinic, championship] = await Promise.all([
        cafePromise,
        campPromise,
        clinicPromise,
        championshipsPromise,
      ]);
      result = {
        cafe: cafe.items[0],
        camp: camp.items[0],
        clinic: clinic.items[0],
        championship: championship.items[0],
      };
    }
    return result;
  }
}
