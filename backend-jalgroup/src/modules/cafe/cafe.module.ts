import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CafeEntity, ServiceItemEntity } from '@src/entities';
import { CafesService } from './services';
import { CafesRepository } from './repositories';
import { CafesController } from '@modules/cafe/controllers';
import { JwtModule } from '@nestjs/jwt';

@Module({
  imports: [
    TypeOrmModule.forFeature([CafeEntity, ServiceItemEntity]),
    JwtModule,
  ],
  providers: [CafesService, CafesRepository],
  controllers: [CafesController],
})
export class CafesModule {}
