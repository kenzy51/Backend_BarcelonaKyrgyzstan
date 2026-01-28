import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import {
  ApiAdminTrainers,
  ApiDeleteHardTrainersDecorator,
  ApiDeleteTrainersDecorator,
  ApiGetListTrainersDecorator,
  ApiGetTrainersIdDecorator,
  ApiPatchActiveTrainersDecorator,
  ApiPatchArchiveTrainersDecorator,
  ApiPatchMoveTrainersDecorator,
  ApiPostCreateTrainersDecorator,
  ApiPutUpdateTrainersDecorator,
} from '@modules/admin/trainer/decorators';
import { AdminTrainersService } from '@modules/admin/trainer/services';
import {
  CreateTrainersDto,
  ListTrainersResponseDto,
  MoveTrainersDto,
  StatusTrainersDto,
  TrainersQuery,
  UpdateTrainersDto,
} from '@modules/admin/trainer/dto/admin.trainer.dto';
import { TrainerEntity } from '@src/entities';

@Controller('admin/trainers')
@ApiAdminTrainers()
export class AdminTrainersController {
  constructor(private readonly _trainerService: AdminTrainersService) {}

  @ApiPostCreateTrainersDecorator()
  @Post()
  async createTrainers(
    @Body() createTrainersDto: CreateTrainersDto,
  ): Promise<TrainerEntity> {
    return this._trainerService.createTrainers(createTrainersDto);
  }

  @ApiPutUpdateTrainersDecorator()
  @Put(':id')
  async updateTrainers(
    @Body() updateTrainersDto: UpdateTrainersDto,
    @Param('id') id: number,
  ): Promise<TrainerEntity> {
    return this._trainerService.updateTrainers(updateTrainersDto, id);
  }

  @ApiGetListTrainersDecorator()
  @Get()
  async listTrainers(
    @Query() query: TrainersQuery,
  ): Promise<ListTrainersResponseDto> {
    return this._trainerService.listTrainers(
      query.status,
      query.trainer_type,
      query.skip,
      query.limit,
    );
  }

  @ApiGetTrainersIdDecorator()
  @Get(':id')
  async findTrainersById(): Promise<void> {}

  @ApiPatchArchiveTrainersDecorator()
  @Patch('/archive')
  async archiveTrainers(
    @Body() archiveTrainersDto: StatusTrainersDto,
  ): Promise<TrainerEntity[]> {
    return this._trainerService.archiveTrainers(archiveTrainersDto);
  }

  @ApiPatchActiveTrainersDecorator()
  @Patch('/active')
  async activeTrainers(
    @Body() activeTrainersDto: StatusTrainersDto,
  ): Promise<TrainerEntity[]> {
    return this._trainerService.activeTrainers(activeTrainersDto);
  }

  @ApiDeleteTrainersDecorator()
  @Patch('/delete')
  async deleteTrainers(
    @Body() deleteTrainersDto: StatusTrainersDto,
  ): Promise<TrainerEntity[]> {
    return this._trainerService.deleteTrainers(deleteTrainersDto);
  }

  @ApiDeleteHardTrainersDecorator()
  @Delete('/delete/:id')
  async hardDeleteTrainers(@Param('id') id: number): Promise<void> {
    return this._trainerService.hardDeleteTrainers(id);
  }

  @ApiPatchMoveTrainersDecorator()
  @Patch('/move/:id')
  async moveTrainers(
    @Param('id') id: number,
    @Body() moveTrainersDto: MoveTrainersDto,
  ): Promise<TrainerEntity> {
    return this._trainerService.moveTrainers(id, moveTrainersDto);
  }
}
