import { Module } from '@nestjs/common';
import { TrainerEntity } from '@src/entities';
import { TrainersService } from './services';
import { TrainersRepository } from './repositories';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TrainersController } from './controllers/trainer.controller';

@Module({
  imports: [TypeOrmModule.forFeature([TrainerEntity])],
  providers: [TrainersService, TrainersRepository],
  controllers: [TrainersController],
})
export class TrainerModule {}
