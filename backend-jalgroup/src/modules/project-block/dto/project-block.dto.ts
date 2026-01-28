import { IsArray, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { PaginationQuery } from '@shared/dto';
import { ProjectBlockEntity } from '@src/entities';

export class ProjectBlocksQuery extends PaginationQuery {}

export class ListProjectBlocksResponseDto {
  @IsArray()
  @ApiProperty()
  items: ProjectBlockEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}
