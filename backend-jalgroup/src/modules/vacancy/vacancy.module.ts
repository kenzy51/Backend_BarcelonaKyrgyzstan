import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VacancyEntity } from '@src/entities';
import { VacanciesService } from './services';
import { VacanciesRepository } from './repositories';
import { VacanciesController } from '@modules/vacancy/controllers';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [TypeOrmModule.forFeature([VacancyEntity]), JwtModule],
  providers: [VacanciesService, VacanciesRepository],
  controllers: [VacanciesController],
  exports: [VacanciesRepository],
})
export class VacanciesModule {}
