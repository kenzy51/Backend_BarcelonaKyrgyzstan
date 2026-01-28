import { IsArray, IsEnum, IsNumber, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { ApplicationsStatuses, ApplicationTypes } from '@shared/enums';
import { PaginationQuery } from '@shared/dto';
import { ApplicationEntity } from '@src/entities/application.entity';

export class ApplicationsQuery extends PaginationQuery {
  @ApiProperty({ example: ApplicationsStatuses.active })
  @IsEnum(ApplicationsStatuses)
  @IsOptional()
  status?: ApplicationsStatuses;

  @ApiProperty({ example: ApplicationTypes.bishkek })
  @IsEnum(ApplicationTypes)
  @IsOptional()
  application_type?: ApplicationTypes;
}

export class ListApplicationsResponseDto {
  @IsArray()
  @ApiProperty()
  items: ApplicationEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}

export class StatusApplicationsDto {
  @IsArray()
  @ApiProperty()
  ids: number[];
}
