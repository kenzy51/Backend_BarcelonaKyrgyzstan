import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_QUESTION_ANSWERS } from '@shared/utils';
import { UpdateQuestionAnswersInterceptor } from '@src/modules/admin/question-answer/interceptors';
export const ApiPutUpdateQuestionAnswersDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(UpdateQuestionAnswersInterceptor),
    ApiOperation({ summary: 'Update Question Answers' }),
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
