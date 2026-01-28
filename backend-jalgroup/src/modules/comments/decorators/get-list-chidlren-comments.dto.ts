import {
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiQuery,
} from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_COMMENTS_REPLY } from '@shared/utils';
export const ApiGetListChildrenCommentsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiQuery({ name: 'skip', type: Number, required: false }),
    ApiQuery({ name: 'limit', type: Number, required: false }),
    ApiParam({ name: 'commentId', type: Number, required: true }),
    ApiOperation({
      summary: 'Find list of comments children',
    }),
    ApiOkResponse({
      description: 'Returns the children comments',
      content: {
        'application/json': {
          example: {
            amount: 1,
            items: [EXAMPLE_COMMENTS_REPLY],
          },
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
