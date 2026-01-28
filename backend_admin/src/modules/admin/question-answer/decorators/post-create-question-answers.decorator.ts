import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_QUESTION_ANSWERS } from '@shared/utils';
export const ApiPostCreateQuestionAnswersDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiOperation({ summary: 'Create Question Answers' }),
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
