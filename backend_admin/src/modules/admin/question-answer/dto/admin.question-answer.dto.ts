import {
  IsArray,
  IsDefined,
  IsNotEmpty,
  IsNotEmptyObject,
  IsNumber,
  IsObject,
  IsOptional,
  IsString,
  ValidateNested,
  ValidationArguments,
} from 'class-validator';
import { ApiProperty, PartialType } from '@nestjs/swagger';
import { PaginationQuery } from '@shared/dto';
import { QuestionAnswerEntity } from '@src/entities/question-answer.entity';
import { MultiLanguageDTO } from '@shared/entities';
import { Type } from 'class-transformer';

export class CreateQuestionAnswersDto {
  @IsDefined()
  @IsNotEmptyObject()
  @IsObject()
  @ValidateNested()
  @Type(() => MultiLanguageDTO)
  @ApiProperty({
    example: {
      ru: 'Вопрос 1',
      en: 'Question 1',
      ky: 'Суроо 1',
    },
  })
  question: MultiLanguageDTO;

  @IsDefined()
  @IsNotEmptyObject()
  @IsObject()
  @ValidateNested()
  @Type(() => MultiLanguageDTO)
  @ApiProperty({
    example: {
      ru: 'Вопрос 1',
      en: 'Answer 1',
      ky: 'Жооп 1',
    },
  })
  answer: MultiLanguageDTO;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsNumber()
  @ApiProperty({ example: 1 })
  infoPageId: number;
}

export class UpdateQuestionAnswersDto extends PartialType(
  CreateQuestionAnswersDto,
) {}

export class QuestionAnswersQuery extends PaginationQuery {
  @ApiProperty()
  @IsString()
  @IsOptional()
  question?: string;
}

export class ListQuestionAnswersResponseDto {
  @IsArray()
  @ApiProperty()
  items: QuestionAnswerEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}
