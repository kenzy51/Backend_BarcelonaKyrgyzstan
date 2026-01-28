import { ApiProperty } from '@nestjs/swagger';
import { PaginationQuery } from '@shared/dto';
import { TrainerTypes } from '@shared/enums';
import { TrainerEntity } from '@src/entities';
import { IsArray, IsEnum, IsNumber, IsOptional } from 'class-validator';

export class ListTrainersResponseDto {
  @IsArray()
  @ApiProperty()
  items: TrainerEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}

export class StatusTrainersDto {
  @IsArray()
  @ApiProperty()
  ids: number[];
}

export class TrainersQuery extends PaginationQuery {
  @ApiProperty({
    example: TrainerTypes.bishkek,
    enum: TrainerTypes,
    required: false,
  })
  @IsEnum(TrainerTypes)
  @IsOptional()
  trainer_type?: TrainerTypes;
}
