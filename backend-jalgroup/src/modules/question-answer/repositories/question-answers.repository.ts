import { Injectable } from '@nestjs/common';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { QuestionAnswerEntity } from '@src/entities';
import { ListQuestionAnswersResponseDto } from '@src/modules/question-answer/dto/question-answer.dto';

@Injectable()
export class QuestionAnswersRepository {
  constructor(
    @InjectRepository(QuestionAnswerEntity)
    private readonly _questionAnswerRepository: Repository<QuestionAnswerEntity>,
  ) {}

  async listQuestionAnswer(
    skip: number,
    take: number,
  ): Promise<ListQuestionAnswersResponseDto> {
    const [questionAnswer, amount] =
      await this._questionAnswerRepository.findAndCount({
        skip,
        take,
        order: { createdAt: -1 },
      });
    return {
      amount,
      items: questionAnswer,
    };
  }

  async findById(id: number): Promise<QuestionAnswerEntity> {
    return this._questionAnswerRepository.findOne({
      where: { id },
    });
  }
}
