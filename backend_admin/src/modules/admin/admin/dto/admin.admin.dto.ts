import { IsArray, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { PaginationQuery } from '@shared/dto';
import { AdminEntity } from '@src/entities/admin.entity';

export class AdminsQuery extends PaginationQuery {}

export class ListAdminsResponseDto {
  @IsArray()
  @ApiProperty()
  items: AdminEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}
