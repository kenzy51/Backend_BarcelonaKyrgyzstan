import {
  IsArray,
  IsDefined,
  IsEnum,
  IsNotEmpty,
  IsNotEmptyObject,
  IsNumber,
  IsObject,
  IsOptional,
  ValidateIf,
  ValidateNested,
  ValidationArguments,
} from 'class-validator';
import { ApiProperty, PartialType } from '@nestjs/swagger';
import { ProjectStatuses, ProjectTypes } from '@shared/enums';
import { BannerExpDto, PaginationQuery, VideoExpDto } from '@shared/dto';
import { ProjectEntity } from '@src/entities/project.entity';
import { MultiLanguageDTO } from '@shared/entities';
import { Type } from 'class-transformer';

export class CreateProjectsDto {
  @IsDefined()
  @IsNotEmptyObject()
  @IsObject()
  @ValidateNested()
  @Type(() => MultiLanguageDTO)
  @ApiProperty({
    example: {
      ru: 'Заголовок Проекта 1',
      en: 'Project title 1',
      ky: 'Проект заголовок 1',
    },
  })
  title: MultiLanguageDTO;

  @IsDefined()
  @IsNotEmptyObject()
  @IsObject()
  @ValidateNested()
  @Type(() => MultiLanguageDTO)
  @ApiProperty({
    example: {
      ru: 'Текст Проекта 1',
      en: 'Project text 1',
      ky: 'Проект текст 1',
    },
  })
  text: MultiLanguageDTO;

  @IsDefined()
  @IsNotEmptyObject()
  @IsObject()
  @ValidateNested()
  @Type(() => BannerExpDto)
  @ApiProperty({
    example: {
      ruId: 1,
      enId: 2,
      kyId: 3,
    },
  })
  banners: BannerExpDto;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsArray()
  @ApiProperty({ example: ['https://aws.com/s3/bucket=0b1feApbeTO'] })
  images: string[];

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsArray()
  @ApiProperty({ example: ['https://aws.com/s3/bucket=0b1feApbeTO'] })
  apartment_images: string[];

  @IsOptional()
  @ValidateIf((_, value) => value !== undefined)
  @IsNotEmptyObject()
  @IsObject()
  @ValidateNested()
  @Type(() => VideoExpDto)
  @ApiProperty({
    example: {
      ruId: 1,
      enId: 2,
      kyId: 3,
    },
  })
  videos: VideoExpDto;

  @ApiProperty()
  @IsNumber()
  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  floor_amount: number;

  @ApiProperty({ example: ProjectTypes.brick })
  @IsEnum(ProjectTypes)
  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  type: ProjectTypes;
}

export class UpdateProjectsDto extends PartialType(CreateProjectsDto) {}

export class ProjectsQuery extends PaginationQuery {
  @ApiProperty({ example: ProjectStatuses.active })
  @IsEnum(ProjectStatuses)
  @IsOptional()
  status?: ProjectStatuses;

  @ApiProperty({ example: ProjectTypes.brick })
  @IsEnum(ProjectTypes)
  @IsOptional()
  type?: ProjectTypes;
}

export class ListProjectsResponseDto {
  @IsArray()
  @ApiProperty()
  items: ProjectEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}

export class StatusProjectsDto {
  @IsArray()
  @ApiProperty()
  ids: number[];
}
