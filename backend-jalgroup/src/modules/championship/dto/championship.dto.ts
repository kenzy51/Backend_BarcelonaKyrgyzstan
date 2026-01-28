import { IsArray, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { ChampionshipEntity } from '@src/entities/championship.entity';
import { PaginationQuery } from '@shared/dto';

export class ListChampionshipsResponseDto {
  @IsArray()
  @ApiProperty()
  items: ChampionshipEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}

export class ChampionshipsQuery extends PaginationQuery {}
