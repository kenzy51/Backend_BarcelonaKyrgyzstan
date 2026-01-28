import {
  IsArray,
  IsDefined,
  IsEnum,
  IsNotEmpty,
  IsNotEmptyObject,
  IsNumber,
  IsObject,
  IsOptional,
  IsUrl,
  ValidateNested,
  ValidationArguments,
} from 'class-validator';
import { ApiProperty, PartialType } from '@nestjs/swagger';
import { TrainerRoles, TrainersStatuses, TrainerTypes } from '@shared/enums';
import { PaginationQuery } from '@shared/dto';
import { TrainerEntity } from '@src/entities/trainer.entity';
import { Type } from 'class-transformer';
import { MultiLanguageDTO } from '@shared/entities';

export class CreateTrainersDto {
  @IsDefined()
  @IsNotEmptyObject()
  @IsObject()
  @ValidateNested()
  @Type(() => MultiLanguageDTO)
  @ApiProperty({
    example: {
      ru: 'Том',
      en: 'Tom',
      ky: 'Том',
    },
  })
  firstname: MultiLanguageDTO;

  @IsDefined()
  @IsNotEmptyObject()
  @IsObject()
  @ValidateNested()
  @Type(() => MultiLanguageDTO)
  @ApiProperty({
    example: {
      ru: 'Сэмпл',
      en: 'Sample',
      ky: 'Сэмпл',
    },
  })
  lastname: MultiLanguageDTO;

  @IsDefined()
  @IsNotEmptyObject()
  @IsObject()
  @ValidateNested()
  @Type(() => MultiLanguageDTO)
  @ApiProperty({
    example: {
      ru: 'Описание Тренера 1',
      en: 'Trainer description 1',
      ky: 'Тренер описание 1',
    },
  })
  description: MultiLanguageDTO;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsEnum(TrainerTypes)
  @ApiProperty({ example: TrainerTypes.bishkek })
  trainer_type: TrainerTypes;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsEnum(TrainerRoles)
  @ApiProperty({ example: TrainerRoles.trainer })
  role_type: TrainerRoles;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsUrl()
  @ApiProperty({ example: 'https://aws.com/s3/bucket=0b1feApbeTO' })
  photo: string;
}

export class UpdateTrainersDto extends PartialType(CreateTrainersDto) {}

export class TrainersQuery extends PaginationQuery {
  @ApiProperty({ example: TrainersStatuses.active })
  @IsEnum(TrainersStatuses)
  @IsOptional()
  status?: TrainersStatuses;

  @ApiProperty({ example: TrainerTypes.bishkek })
  @IsEnum(TrainerTypes)
  @IsOptional()
  trainer_type?: TrainerTypes;
}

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

export class MoveTrainersDto {
  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsEnum(TrainerTypes)
  @ApiProperty({ example: TrainerTypes.bishkek })
  trainer_type: TrainerTypes;
}
