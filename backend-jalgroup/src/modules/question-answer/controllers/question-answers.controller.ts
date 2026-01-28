import { Controller, Get, Query } from '@nestjs/common';
import {
  ApiQuestionAnswers,
  ApiGetListQuestionAnswersDecorator,
} from '@modules/question-answer/decorators';
import { QuestionAnswersService } from '@modules/question-answer/services';
import {
  ListQuestionAnswersResponseDto,
  QuestionAnswersQuery,
} from '@modules/question-answer/dto/question-answer.dto';
import { ApiGetQuestionAnswersIdDecorator } from '@modules/question-answer/decorators';

@Controller('/question-answers')
@ApiQuestionAnswers()
export class QuestionAnswersController {
  constructor(
    private readonly _questionAnswerService: QuestionAnswersService,
  ) {}
  @ApiGetListQuestionAnswersDecorator()
  @Get()
  async listQuestionAnswers(
    @Query() query: QuestionAnswersQuery,
  ): Promise<ListQuestionAnswersResponseDto> {
    return this._questionAnswerService.listQuestionAnswers(
      query.skip,
      query.limit,
    );
  }

  @ApiGetQuestionAnswersIdDecorator()
  @Get(':id')
  async findQuestionAnswersById(): Promise<void> {
    return;
  }
}
