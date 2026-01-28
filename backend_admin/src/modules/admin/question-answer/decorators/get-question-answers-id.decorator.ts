import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_QUESTION_ANSWERS } from '@shared/utils';
import { QuestionAnswersInterceptor } from '@src/modules/admin/question-answer/interceptors';
export const ApiGetQuestionAnswersIdDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(QuestionAnswersInterceptor),
    ApiOperation({
      summary: 'Find the question answers by Id',
    }),
    ApiOkResponse({
      description: 'Returns the question answers',
      content: {
        'application/json': {
          example: EXAMPLE_QUESTION_ANSWERS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
