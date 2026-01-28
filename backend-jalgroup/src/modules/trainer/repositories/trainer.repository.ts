import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { TrainerEntity } from '@src/entities';
import { ListTrainersResponseDto } from '@src/modules/trainer/dto/trainer.dto';
import { TrainerTypes, TrainersStatuses } from '@shared/enums';

@Injectable()
export class TrainersRepository {
  constructor(
    @InjectRepository(TrainerEntity)
    private readonly _trainerRepository: Repository<TrainerEntity>,
  ) {}

  async listTrainer(
    skip: number,
    take: number,
    trainer_type: TrainerTypes,
  ): Promise<ListTrainersResponseDto> {
    const [trainer, amount] = await this._trainerRepository.findAndCount({
      skip,
      take,
      where: { trainer_type, status: TrainersStatuses.active },
    });
    return {
      amount,
      items: trainer,
    };
  }

  async findById(id: number) {
    return this._trainerRepository.findOneBy({ id });
  }
}
