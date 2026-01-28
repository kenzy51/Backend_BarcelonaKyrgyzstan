import { Injectable } from '@nestjs/common';
import { TrainerTypes } from '@shared/enums';
import { ListTrainersResponseDto } from '../dto';
import { TrainersRepository } from '../repositories';

@Injectable()
export class TrainersService {
  constructor(private readonly _TrainersRepository: TrainersRepository) {}
  async listTrainers(
    type: TrainerTypes = TrainerTypes.bishkek,
    skip = 0,
    take = 10,
  ): Promise<ListTrainersResponseDto> {
    return this._TrainersRepository.listTrainer(skip, take, type);
  }
}
