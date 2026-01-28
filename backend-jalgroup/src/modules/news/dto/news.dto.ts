import { IsArray, IsEnum, IsNumber, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { NewsTypes } from '@shared/enums';
import { NewsEntity } from '@src/entities';
import { PaginationQuery } from '@shared/dto';

export class NewsQuery extends PaginationQuery {
  @ApiProperty({
    example: NewsTypes.bishkek,
    required: false,
    enum: NewsTypes,
  })
  @IsEnum(NewsTypes)
  @IsOptional()
  news_type?: NewsTypes;
}

export class ListNewsResponseDto {
  @IsArray()
  @ApiProperty()
  items: NewsEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}

export class NewsAndCommentAmountResponseDto extends NewsEntity {
  @IsNumber()
  @ApiProperty()
  commentAmount: number;
}
