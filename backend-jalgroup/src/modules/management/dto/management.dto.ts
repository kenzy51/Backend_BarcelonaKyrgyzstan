import { IsArray, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { PaginationQuery } from '@shared/dto';
import { ManagementEntity } from '@src/entities/management.entity';

export class ManagementsQuery extends PaginationQuery {}

export class ListManagementsResponseDto {
  @IsArray()
  @ApiProperty()
  items: ManagementEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}
