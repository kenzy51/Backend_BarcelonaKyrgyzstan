import { IsArray, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { PaginationQuery } from '@shared/dto';
import { ProjectEntity } from '@src/entities/project.entity';

export class ProjectsQuery extends PaginationQuery {}

export class ListProjectsResponseDto {
  @IsArray()
  @ApiProperty()
  items: ProjectEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}
