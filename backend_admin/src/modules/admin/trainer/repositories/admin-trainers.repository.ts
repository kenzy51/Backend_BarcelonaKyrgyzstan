import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { TrainerEntity } from '@src/entities';
import {
  CreateTrainersDto,
  ListTrainersResponseDto,
  UpdateTrainersDto,
} from '@src/modules/admin/trainer/dto/admin.trainer.dto';
import { TrainersStatuses, TrainerTypes } from '@shared/enums';
import { TrainersStatusesDto } from '@shared/dto/common.dto';

@Injectable()
export class AdminTrainersRepository {
  constructor(
    @InjectRepository(TrainerEntity)
    private readonly _trainerRepository: Repository<TrainerEntity>,
  ) {}

  async saveTrainer(
    createTrainerDto: CreateTrainersDto,
  ): Promise<TrainerEntity> {
    return this._trainerRepository.save({
      ...createTrainerDto,
      status: TrainersStatuses.active,
    });
  }

  async updateTrainer(
    id: number,
    updateTrainerDto: UpdateTrainersDto | TrainersStatusesDto,
  ): Promise<TrainerEntity> {
    const data = { ...updateTrainerDto, updatedAt: new Date() };
    await this._trainerRepository.update(id, {
      ...data,
    });
    return this.findById(id);
  }

  async listTrainer(
    skip: number,
    take: number,
    status: TrainersStatuses,
    trainer_type: TrainerTypes,
  ): Promise<ListTrainersResponseDto> {
    const [trainer, amount] = await this._trainerRepository.findAndCount({
      skip,
      take,
      where: { status, trainer_type },
      order: { createdAt: 'DESC' },
    });
    return {
      amount,
      items: trainer,
    };
  }

  async findById(id: number): Promise<TrainerEntity> {
    return this._trainerRepository.findOneBy({ id });
  }

  async archiveTrainer(id: number): Promise<TrainerEntity> {
    await this._trainerRepository.update(id, {
      status: TrainersStatuses.archieved,
      updatedAt: new Date(),
    });
    return this.findById(id);
  }

  async activeTrainer(id: number): Promise<TrainerEntity> {
    await this._trainerRepository.update(id, {
      status: TrainersStatuses.active,
      updatedAt: new Date(),
    });
    return this.findById(id);
  }

  async deleteTrainer(id: number): Promise<TrainerEntity> {
    await this._trainerRepository.update(id, {
      status: TrainersStatuses.deleted,
      updatedAt: new Date(),
    });
    return this.findById(id);
  }

  async hardDeleteTrainer(id: number): Promise<void> {
    await this._trainerRepository.delete(id);
  }

  async moveTrainer(
    id: number,
    trainer_type: TrainerTypes,
  ): Promise<TrainerEntity> {
    await this._trainerRepository.update(id, {
      trainer_type,
    });
    return this.findById(id);
  }
}
