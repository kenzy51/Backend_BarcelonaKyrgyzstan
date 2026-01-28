import { QuestionAnswerEntity } from '@src/entities';
import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { AdminQuestionAnswersRepository } from '@modules/admin/question-answer/repositories';
import {
  CreateQuestionAnswersDto,
  ListQuestionAnswersResponseDto,
  UpdateQuestionAnswersDto,
} from '@modules/admin/question-answer/dto';
import { AdminInfoPagesRepository } from '@modules/admin/info-page/repositories';
import { InfoPageTypes } from '@shared/enums';

@Injectable()
export class AdminQuestionAnswersService {
  constructor(
    private readonly _adminQuestionAnswersRepository: AdminQuestionAnswersRepository,
    private readonly _adminInfoPagesRepository: AdminInfoPagesRepository,
  ) {}

  async createQuestionAnswers(
    createQuestionAnswersDto: CreateQuestionAnswersDto,
  ): Promise<QuestionAnswerEntity> {
    const infoPage = await this._adminInfoPagesRepository.findById(
      createQuestionAnswersDto.infoPageId,
    );
    if (!infoPage)
      throw new NotFoundException(
        `Info Page ${createQuestionAnswersDto.infoPageId} doesn't Exists`,
      );
    if (infoPage.info_page_type !== InfoPageTypes.faq)
      throw new BadRequestException(
        `Info Page ${createQuestionAnswersDto.infoPageId} is not a faq page`,
      );
    return await this._adminQuestionAnswersRepository.saveQuestionAnswer(
      createQuestionAnswersDto,
      infoPage,
    );
  }

  async updateQuestionAnswers(
    updateQuestionAnswersDto: UpdateQuestionAnswersDto,
    id: number,
  ): Promise<QuestionAnswerEntity> {
    let infoPage;
    if (updateQuestionAnswersDto.infoPageId) {
      infoPage = await this._adminInfoPagesRepository.findById(
        updateQuestionAnswersDto.infoPageId,
      );
      if (!infoPage)
        throw new NotFoundException(
          `Info Page ${updateQuestionAnswersDto.infoPageId} doesn't Exists`,
        );
    }

    return this._adminQuestionAnswersRepository.updateQuestionAnswer(
      id,
      updateQuestionAnswersDto,
      infoPage,
    );
  }

  async listQuestionAnswers(
    skip: number = 0,
    take: number = 10,
    question?: string,
  ): Promise<ListQuestionAnswersResponseDto> {
    return this._adminQuestionAnswersRepository.listQuestionAnswer(
      skip,
      take,
      question,
    );
  }

  async hardDeleteQuestionAnswers(id: number): Promise<void> {
    return await this._adminQuestionAnswersRepository.hardDeleteQuestionAnswer(
      id,
    );
  }
}
