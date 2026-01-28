import { Injectable } from '@nestjs/common';
import { AdminTrainersRepository } from '@modules/admin/trainer/repositories';
import {
  CreateTrainersDto,
  ListTrainersResponseDto,
  MoveTrainersDto,
  StatusTrainersDto,
  UpdateTrainersDto,
} from '@modules/admin/trainer/dto/admin.trainer.dto';
import { TrainerEntity } from '@src/entities';
import { TrainersStatuses, TrainerTypes } from '@shared/enums';
import { MinioSevrice } from '@src/modules/core/minio/minio.service';

@Injectable()
export class AdminTrainersService {
  constructor(
    private readonly _adminTrainersRepository: AdminTrainersRepository,
    private readonly _adminMinioService: MinioSevrice,
  ) {}

  async createTrainers(
    createTrainersDto: CreateTrainersDto,
  ): Promise<TrainerEntity> {
    return this._adminTrainersRepository.saveTrainer(createTrainersDto);
  }

  async updateTrainers(
    updateTrainersDto: UpdateTrainersDto,
    id: number,
  ): Promise<TrainerEntity> {
    const trainer = await this._adminTrainersRepository.findById(id);
    const updateTrainer = await this._adminTrainersRepository.updateTrainer(
      id,
      updateTrainersDto,
    );

    if (updateTrainersDto.photo && trainer.photo !== updateTrainersDto.photo) {
      await this._adminMinioService.deleteFilesByLink(trainer.photo);
    }
    return updateTrainer;
  }

  async listTrainers(
    status: TrainersStatuses = TrainersStatuses.active,
    type: TrainerTypes = TrainerTypes.bishkek,
    skip: number = 0,
    take: number = 10,
  ): Promise<ListTrainersResponseDto> {
    return this._adminTrainersRepository.listTrainer(skip, take, status, type);
  }

  async archiveTrainers(
    archiveTrainersDto: StatusTrainersDto,
  ): Promise<TrainerEntity[]> {
    const { ids } = archiveTrainersDto;
    return await Promise.all(
      ids.map(async (id) => {
        return await this._adminTrainersRepository.archiveTrainer(id);
      }),
    );
  }

  async activeTrainers(
    activeTrainersDto: StatusTrainersDto,
  ): Promise<TrainerEntity[]> {
    const { ids } = activeTrainersDto;
    return await Promise.all(
      ids.map(async (id) => {
        return await this._adminTrainersRepository.activeTrainer(id);
      }),
    );
  }

  async deleteTrainers(
    deleteTrainersDto: StatusTrainersDto,
  ): Promise<TrainerEntity[]> {
    const { ids } = deleteTrainersDto;
    return await Promise.all(
      ids.map(async (id) => {
        return await this._adminTrainersRepository.deleteTrainer(id);
      }),
    );
  }

  async hardDeleteTrainers(id: number): Promise<void> {
    const trainer = await this._adminTrainersRepository.findById(Number(id));
    await this._adminTrainersRepository.hardDeleteTrainer(id);
    await this._adminMinioService.deleteFilesByLink(trainer.photo);
  }

  async moveTrainers(
    id: number,
    moveTrainersDto: MoveTrainersDto,
  ): Promise<TrainerEntity> {
    return await this._adminTrainersRepository.moveTrainer(
      id,
      moveTrainersDto.trainer_type,
    );
  }
}
