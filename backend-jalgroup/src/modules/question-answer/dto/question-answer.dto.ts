import { IsArray, IsNumber } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { QuestionAnswerEntity } from '@src/entities/question-answer.entity';
import { PaginationQuery } from '@shared/dto';

export class ListQuestionAnswersResponseDto {
  @IsArray()
  @ApiProperty()
  items: QuestionAnswerEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}

export class QuestionAnswersQuery extends PaginationQuery {}
