import {
  IsArray,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsUrl,
  ValidationArguments,
} from 'class-validator';
import { ApiProperty, PartialType } from '@nestjs/swagger';
import { PaginationQuery } from '@shared/dto';
import { VideoEntity } from '@src/entities/video.entity';

export class CreateVideosDto {
  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsUrl()
  @ApiProperty({ example: 'https://aws.com/s3/bucket=0b1feApbeTO' })
  video: string;

  @IsOptional()
  @IsUrl()
  @ApiProperty({ example: 'https://aws.com/s3/bucket=0b1feApbeTO' })
  preview_path: string;
}

export class UpdateVideosDto extends PartialType(CreateVideosDto) {}

export class VideosQuery extends PaginationQuery {}

export class ListVideosResponseDto {
  @IsArray()
  @ApiProperty()
  items: VideoEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}

export class VideoDTO {
  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  en: VideoEntity;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  ru: VideoEntity;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  ky: VideoEntity;
}
