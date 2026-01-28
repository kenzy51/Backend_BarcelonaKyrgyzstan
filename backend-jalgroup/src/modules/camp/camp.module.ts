import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CampEntity, ServiceItemEntity } from '@src/entities';
import { CampsService } from './services';
import { CampsRepository } from './repositories';
import { CampsController } from '@modules/camp/controllers';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    TypeOrmModule.forFeature([CampEntity, ServiceItemEntity]),
    JwtModule,
  ],
  providers: [CampsService, CampsRepository],
  controllers: [CampsController],
})
export class CampsModule {}
