import { IsArray, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { ExperienceMainpageEntity } from '@src/entities/experience-mainpage.entity';
import { PaginationQuery } from '@shared/dto';

export class ListExperienceMainpagesResponseDto {
  @IsArray()
  @ApiProperty()
  items: ExperienceMainpageEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}

export class ExperienceMainpagesQuery extends PaginationQuery {}
