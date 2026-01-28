import { IsArray, IsEnum, IsNumber, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { PaginationQuery } from '@shared/dto';
import { VacancyReplyEntity } from '@src/entities/vacancy-reply.entity';
import { VacancyReplyStatuses, VacancyTypes } from '@shared/enums';

export class VacancyRepliesQuery extends PaginationQuery {
  @ApiProperty({ example: VacancyReplyStatuses.review })
  @IsEnum(VacancyReplyStatuses)
  @IsOptional()
  status?: VacancyReplyStatuses;

  @ApiProperty({ example: VacancyTypes.barca_experience })
  @IsEnum(VacancyTypes)
  @IsOptional()
  vacancy_reply_type?: VacancyTypes;
}

export class ListVacancyRepliesResponseDto {
  @IsArray()
  @ApiProperty()
  items: VacancyReplyEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}

export class StatusVacancyRepliesDto {
  @IsArray()
  @ApiProperty()
  ids: number[];
}
