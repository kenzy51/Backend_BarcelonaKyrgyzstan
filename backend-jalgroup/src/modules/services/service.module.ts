import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ServicesService } from './services';
import { JwtModule } from '@nestjs/jwt';
import { ServicesController } from '@modules/services/controllers';
import {
  CafeEntity,
  CampEntity,
  ChampionshipEntity,
  ClinicEntity,
  MuseumEntity,
} from '@src/entities';
import { CafesRepository } from '@modules/cafe/repositories';
import { CampsRepository } from '@modules/camp/repositories';
import { MuseumsRepository } from '@modules/museum/repositories';
import { ClinicsRepository } from '@modules/clinic/repositories';
import { ChampionshipsRepository } from '@modules/championship/repositories';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      CafeEntity,
      CampEntity,
      MuseumEntity,
      ClinicEntity,
      ChampionshipEntity,
    ]),
    JwtModule,
  ],
  providers: [
    ServicesService,
    CafesRepository,
    CampsRepository,
    MuseumsRepository,
    ClinicsRepository,
    ChampionshipsRepository,
  ],
  controllers: [ServicesController],
})
export class ServicesModule {}
