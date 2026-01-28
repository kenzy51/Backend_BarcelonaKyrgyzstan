import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ClinicEntity, ServiceItemEntity } from '@src/entities';
import { ClinicsService } from './services';
import { ClinicsRepository } from './repositories';
import { ClinicsController } from '@modules/clinic/controllers';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    TypeOrmModule.forFeature([ClinicEntity, ServiceItemEntity]),
    JwtModule,
  ],
  providers: [ClinicsService, ClinicsRepository],
  controllers: [ClinicsController],
})
export class ClinicsModule {}
