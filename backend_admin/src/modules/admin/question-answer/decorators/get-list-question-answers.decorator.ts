import { ApiOkResponse, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_QUESTION_ANSWERS } from '@shared/utils';
export const ApiGetListQuestionAnswersDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiQuery({ name: 'skip', type: Number, required: false }),
    ApiQuery({ name: 'limit', type: Number, required: false }),
    ApiQuery({ name: 'question', type: String, required: false }),
    ApiOperation({
      summary: 'Find list of question answers',
    }),
    ApiOkResponse({
      description: 'Returns the question answers',
      content: {
        'application/json': {
          example: [EXAMPLE_QUESTION_ANSWERS],
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
