import { Injectable } from '@nestjs/common';
import { QuestionAnswersRepository } from '@modules/question-answer/repositories';
import { ListQuestionAnswersResponseDto } from '@modules/question-answer/dto/question-answer.dto';

@Injectable()
export class QuestionAnswersService {
  constructor(
    private readonly _questionAnswersRepository: QuestionAnswersRepository,
  ) {}

  async listQuestionAnswers(
    skip = 0,
    take = 10,
  ): Promise<ListQuestionAnswersResponseDto> {
    return this._questionAnswersRepository.listQuestionAnswer(skip, take);
  }
}
