import { ApiOkResponse, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_VACANCY_REPLIES } from '@shared/utils';
export const ApiGetListVacancyRepliesDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiQuery({ name: 'skip', type: Number, required: false }),
    ApiQuery({ name: 'limit', type: Number, required: false }),
    ApiQuery({ name: 'status', type: String, required: false }),
    ApiQuery({ name: 'vacancy_reply_type', type: String, required: false }),
    ApiOperation({
      summary: 'Find list of vacancy replies',
    }),
    ApiOkResponse({
      description: 'Returns the vacancy replies',
      content: {
        'application/json': {
          example: [EXAMPLE_VACANCY_REPLIES],
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
