import { Controller, Get, Query } from '@nestjs/common';
import { TrainersService } from '@modules/trainer/services';
import {
  ListTrainersResponseDto,
  TrainersQuery,
} from '@modules/trainer/dto/trainer.dto';
import {
  ApiTrainers,
  ApiGetListTrainersDecorator,
  ApiGetTrainersIdDecorator,
} from '../decorators';

@Controller('trainers')
@ApiTrainers()
export class TrainersController {
  constructor(private readonly _trainerService: TrainersService) {}

  @ApiGetListTrainersDecorator()
  @Get()
  async listTrainers(
    @Query() query: TrainersQuery,
  ): Promise<ListTrainersResponseDto> {
    return this._trainerService.listTrainers(
      query.trainer_type,
      query.skip,
      query.limit,
    );
  }

  @ApiGetTrainersIdDecorator()
  @Get(':id')
  async findTrainersById(): Promise<void> {
    return;
  }
}
