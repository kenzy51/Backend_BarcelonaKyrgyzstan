import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { InfoPageEntity, QuestionAnswerEntity } from '@src/entities';
import { Repository } from 'typeorm';
import {
  CreateQuestionAnswersDto,
  ListQuestionAnswersResponseDto,
  UpdateQuestionAnswersDto,
} from '@modules/admin/question-answer/dto';
import { omitValue } from '@shared/utils';

@Injectable()
export class AdminQuestionAnswersRepository {
  constructor(
    @InjectRepository(QuestionAnswerEntity)
    private readonly _questionAnswerRepository: Repository<QuestionAnswerEntity>,
  ) {}

  async saveQuestionAnswer(
    createQuestionAnswerDto: CreateQuestionAnswersDto,
    infoPage: InfoPageEntity,
  ): Promise<QuestionAnswerEntity> {
    const dto = await omitValue(createQuestionAnswerDto, ['infoPageId']);
    const { id } = await this._questionAnswerRepository.save({
      ...dto,
      info_page: infoPage,
    });
    return this.findById(id);
  }

  async updateQuestionAnswer(
    id: number,
    updateQuestionAnswerDto: UpdateQuestionAnswersDto,
    info_page?: InfoPageEntity,
  ): Promise<QuestionAnswerEntity> {
    const dto = await omitValue(updateQuestionAnswerDto, ['infoPageId']);
    await this._questionAnswerRepository.update(id, {
      ...dto,
      updatedAt: new Date(),
      info_page,
    });
    return this.findById(id);
  }

  async listQuestionAnswer(
    skip: number,
    take: number,
    question?: string,
  ): Promise<ListQuestionAnswersResponseDto> {
    const builder =
      this._questionAnswerRepository.createQueryBuilder('questionAnswer');

    if (question) {
      const regex = new RegExp(
        question.replace(/[-[\]{}()*+?.,\\^$|#\s]/g, '\\$&'),
        'i',
      );
      builder.andWhere("LOWER(questionAnswer.question ->> 'ru') ~ :regex", {
        regex: regex.source.toLowerCase(),
      });
    }
    const [questionAnswer, amount] = await builder
      .skip(skip)
      .take(take)
      .orderBy('questionAnswer.createdAt', 'DESC')
      .leftJoinAndSelect('questionAnswer.info_page', 'infoPage')
      .getManyAndCount();
    return {
      amount,
      items: questionAnswer,
    };
  }

  async findById(id: number): Promise<QuestionAnswerEntity> {
    return this._questionAnswerRepository.findOne({
      where: { id },
      relations: ['info_page'],
    });
  }

  async findByName(question: string): Promise<QuestionAnswerEntity> {
    return this._questionAnswerRepository.findOne({
      where: { question: { ru: question } },
      relations: ['info_page'],
    });
  }

  async hardDeleteQuestionAnswer(id: number): Promise<void> {
    await this._questionAnswerRepository.delete(id);
  }
}
