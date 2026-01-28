import { ApiProperty } from '@nestjs/swagger';
import {
  ApiMultipleFilesProperty,
  ApiSinglFileProperty,
} from '../decorators/api-file.decorator';
import { IsOptional } from 'class-validator';

export class UploadFilesDto {
  @ApiMultipleFilesProperty()
  files: Express.Multer.File[];
}

export class UploadFileDto {
  @ApiSinglFileProperty()
  file: Express.Multer.File;
}
export class ResizeDto {
  @ApiProperty({
    description: 'Max file width',
    example: 2048,
    required: false,
    default: 2084,
  })
  @IsOptional()
  maxWidth?: string;

  @ApiProperty({
    description: 'Max file hieght',
    example: 1080,
    required: false,
    default: 1080,
  })
  @IsOptional()
  maxHeight?: string;

  @ApiProperty({
    description: 'Ignoring aspect ratio',
    example: true,
    required: false,
    default: true,
    type: Boolean,
  })
  @IsOptional()
  preserveAspectRatio?: string;
}
