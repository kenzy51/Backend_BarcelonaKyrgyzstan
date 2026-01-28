import { IsArray, IsEnum, IsNumber, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { JalgroupApplicationsStatuses } from '@shared/enums';
import { PaginationQuery } from '@shared/dto';
import { JalgroupApplicationEntity } from '@src/entities/jalgroup-application.entity';

export class JalgroupApplicationsQuery extends PaginationQuery {
  @ApiProperty({ example: JalgroupApplicationsStatuses.active })
  @IsEnum(JalgroupApplicationsStatuses)
  @IsOptional()
  status?: JalgroupApplicationsStatuses;
}

export class ListJalgroupApplicationsResponseDto {
  @IsArray()
  @ApiProperty()
  items: JalgroupApplicationEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}

export class StatusJalgroupApplicationsDto {
  @IsArray()
  @ApiProperty()
  ids: number[];
}
