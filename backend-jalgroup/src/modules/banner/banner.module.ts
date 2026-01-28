import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BannerEntity, ServiceItemEntity } from '@src/entities';
import { BannersService } from './services';
import { BannersRepository } from './repositories';
import { BannersController } from '@modules/banner/controllers';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    TypeOrmModule.forFeature([BannerEntity, ServiceItemEntity]),
    JwtModule,
  ],
  providers: [BannersService, BannersRepository],
  controllers: [BannersController],
})
export class BannersModule {}
