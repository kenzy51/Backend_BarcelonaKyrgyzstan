import { IsArray, IsEnum, IsNumber, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { UsersStatuses } from '@shared/enums';
import { PaginationQuery } from '@shared/dto';
import { UserEntity } from '@src/entities/user.entity';

export class UsersQuery extends PaginationQuery {
  @ApiProperty({ example: UsersStatuses.active })
  @IsEnum(UsersStatuses)
  @IsOptional()
  status?: UsersStatuses;
}

export class ListUsersResponseDto {
  @IsArray()
  @ApiProperty()
  items: UserEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}

export class StatusUsersDto {
  @IsArray()
  @ApiProperty()
  ids: number[];
}
