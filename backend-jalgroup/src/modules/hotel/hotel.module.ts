import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HotelEntity, ServiceItemEntity } from '@src/entities';
import { HotelsService } from './services';
import { HotelsRepository } from './repositories';
import { HotelsController } from '@modules/hotel/controllers';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    TypeOrmModule.forFeature([HotelEntity, ServiceItemEntity]),
    JwtModule,
  ],
  providers: [HotelsService, HotelsRepository],
  controllers: [HotelsController],
})
export class HotelsModule {}
