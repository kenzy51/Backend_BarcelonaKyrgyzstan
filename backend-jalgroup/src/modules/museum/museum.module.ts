import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MuseumEntity, ServiceItemEntity } from '@src/entities';
import { MuseumsService } from './services';
import { MuseumsRepository } from './repositories';
import { MuseumsController } from '@modules/museum/controllers';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    TypeOrmModule.forFeature([MuseumEntity, ServiceItemEntity]),
    JwtModule,
  ],
  providers: [MuseumsService, MuseumsRepository],
  controllers: [MuseumsController],
})
export class MuseumsModule {}
