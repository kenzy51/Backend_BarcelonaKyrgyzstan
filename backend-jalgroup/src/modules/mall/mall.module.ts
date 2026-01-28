import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { MallEntity, ServiceItemEntity } from '@src/entities';
import { MallsService } from './services';
import { MallsRepository } from './repositories';
import { MallsController } from '@modules/mall/controllers';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    TypeOrmModule.forFeature([MallEntity, ServiceItemEntity]),
    JwtModule,
  ],
  providers: [MallsService, MallsRepository],
  controllers: [MallsController],
})
export class MallsModule {}
