import { ApiOkResponse, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_NEWS } from '@shared/utils';
export const ApiGetListNewsDecorator = (): ReturnType<typeof applyDecorators> =>
  applyDecorators(
    ApiQuery({ name: 'skip', type: Number, required: false }),
    ApiQuery({ name: 'limit', type: Number, required: false }),
    ApiOperation({
      summary: 'Find list of news',
    }),
    ApiOkResponse({
      description: 'Returns the news',
      content: {
        'application/json': {
          example: [EXAMPLE_NEWS],
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
