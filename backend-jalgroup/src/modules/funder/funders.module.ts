import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { FunderEntity } from '@src/entities';
import { FundersService } from './services';
import { FundersRepository } from './repositories';
import { FundersController } from './controllers';

@Module({
  imports: [TypeOrmModule.forFeature([FunderEntity])],
  providers: [FundersService, FundersRepository],
  controllers: [FundersController],
})
export class FundersModule {}
