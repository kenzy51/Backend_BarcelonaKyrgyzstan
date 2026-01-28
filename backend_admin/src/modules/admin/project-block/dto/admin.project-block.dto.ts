import {
  IsArray,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  ValidationArguments,
} from 'class-validator';
import { ApiProperty, PartialType } from '@nestjs/swagger';
import { PaginationQuery } from '@shared/dto';
import { ProjectBlockEntity } from '@src/entities';
import { ProjectBlockNames } from '@shared/enums';

export class CreateProjectBlocksDto {
  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsArray()
  @ApiProperty({ example: ['https://aws.com/s3/bucket=0b1feApbeTO'] })
  images: string[];

  @ApiProperty({ example: ProjectBlockNames.A })
  @IsEnum(ProjectBlockNames)
  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  block_name: ProjectBlockNames;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsNumber()
  @ApiProperty({ example: 1 })
  projectId: number;
}

export class UpdateProjectBlocksDto extends PartialType(
  CreateProjectBlocksDto,
) {}

export class ListProjectBlocksResponseDto {
  @IsArray()
  @ApiProperty()
  items: ProjectBlockEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}

export class ProjectBlocksQuery extends PaginationQuery {
  @ApiProperty({ example: ProjectBlockNames.A })
  @IsEnum(ProjectBlockNames)
  @IsOptional()
  block_name?: ProjectBlockNames;
}
