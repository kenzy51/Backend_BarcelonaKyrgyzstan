import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ApartmentEntity } from '@src/entities';
import { ApartmentsService } from './services';
import { ApartmentsRepository } from './repositories';
import { ApartmentsController } from '@modules/apartment/controllers';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [TypeOrmModule.forFeature([ApartmentEntity]), JwtModule],
  providers: [ApartmentsService, ApartmentsRepository],
  controllers: [ApartmentsController],
})
export class ApartmentsModule {}
