import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { DeleteQuestionAnswersInterceptor } from '@src/modules/admin/question-answer/interceptors';
export const ApiDeleteHardQuestionAnswersDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(DeleteQuestionAnswersInterceptor),
    ApiOperation({
      summary: 'Delete news (Hard)',
    }),
    ApiOkResponse({
      description: 'Returns the delete message',
      content: {
        'application/json': {
          example: { message: 'QuestionAnswers Deleted Successfully.' },
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
