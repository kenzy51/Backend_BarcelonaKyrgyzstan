import {
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_COMMENTS } from '@shared/utils';
export const ApiGetListCommentsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiQuery({ name: 'skip', type: Number, required: false }),
    ApiQuery({ name: 'limit', type: Number, required: false }),
    ApiParam({ name: 'newsId', type: String, required: true }),
    ApiOperation({
      summary: 'Find list of comments',
    }),
    ApiOkResponse({
      description: 'Returns the comments',
      content: {
        'application/json': {
          example: {
            amount: 1,
            items: [EXAMPLE_COMMENTS],
          },
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
