import { ApiOkResponse, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_NEWS } from '@shared/utils';
export const ApiGetListNewsDecorator = (): ReturnType<typeof applyDecorators> =>
  applyDecorators(
    ApiQuery({ name: 'skip', type: Number, required: false }),
    ApiQuery({ name: 'limit', type: Number, required: false }),
    ApiQuery({ name: 'status', type: String, required: false }),
    ApiQuery({ name: 'news_type', type: String, required: false }),
    ApiQuery({ name: 'title', type: String, required: false }),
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
