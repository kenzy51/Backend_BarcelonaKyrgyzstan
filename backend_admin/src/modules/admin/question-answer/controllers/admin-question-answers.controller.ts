import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import {
  ApiAdminQuestionAnswers,
  ApiDeleteHardQuestionAnswersDecorator,
  ApiGetListQuestionAnswersDecorator,
  ApiGetQuestionAnswersIdDecorator,
  ApiPostCreateQuestionAnswersDecorator,
  ApiPutUpdateQuestionAnswersDecorator,
} from '@modules/admin/question-answer/decorators';
import { AdminQuestionAnswersService } from '@modules/admin/question-answer/services';
import {
  CreateQuestionAnswersDto,
  ListQuestionAnswersResponseDto,
  QuestionAnswersQuery,
  UpdateQuestionAnswersDto,
} from '@modules/admin/question-answer/dto';
import { QuestionAnswerEntity } from '@src/entities';

@Controller('admin/question-answers')
@ApiAdminQuestionAnswers()
export class AdminQuestionAnswersController {
  constructor(
    private readonly _questionAnswerService: AdminQuestionAnswersService,
  ) {}

  @ApiPostCreateQuestionAnswersDecorator()
  @Post()
  async createQuestionAnswers(
    @Body() createQuestionAnswersDto: CreateQuestionAnswersDto,
  ): Promise<QuestionAnswerEntity> {
    return this._questionAnswerService.createQuestionAnswers(
      createQuestionAnswersDto,
    );
  }

  @ApiPutUpdateQuestionAnswersDecorator()
  @Put(':id')
  async updateQuestionAnswers(
    @Body() updateQuestionAnswersDto: UpdateQuestionAnswersDto,
    @Param('id') id: number,
  ): Promise<QuestionAnswerEntity> {
    return this._questionAnswerService.updateQuestionAnswers(
      updateQuestionAnswersDto,
      id,
    );
  }

  @ApiGetListQuestionAnswersDecorator()
  @Get()
  async listQuestionAnswers(
    @Query() query: QuestionAnswersQuery,
  ): Promise<ListQuestionAnswersResponseDto> {
    return this._questionAnswerService.listQuestionAnswers(
      query.skip,
      query.limit,
      query.question,
    );
  }

  @ApiGetQuestionAnswersIdDecorator()
  @Get(':id')
  async findQuestionAnswersById(): Promise<void> {}

  @ApiDeleteHardQuestionAnswersDecorator()
  @Delete('/delete/:id')
  async hardDeleteQuestionAnswers(@Param('id') id: number): Promise<void> {
    return this._questionAnswerService.hardDeleteQuestionAnswers(id);
  }
}
