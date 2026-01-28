import { ApiOkResponse, ApiOperation, ApiParam } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_COMMENTS, EXAMPLE_COMMENTS_REPLY } from '@shared/utils';
export const ApiGetReplyCommentsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiParam({ name: 'commentId', type: String, required: true }),
    ApiOperation({
      summary: 'Find reply of comments',
    }),
    ApiOkResponse({
      description: 'Returns the reply comment',
      content: {
        'application/json': {
          example: {
            items: [EXAMPLE_COMMENTS],
            reply: [EXAMPLE_COMMENTS_REPLY],
            meta: {
              news: {
                id: '226e7e00-0de0-4f76-b2d8-390aa9de0d94',
                type: 'common',
              },
              replyCount: {
                up: 2,
                down: 0,
              },
              commentCount: {
                up: 15,
                down: 29,
              },
            },
          },
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
