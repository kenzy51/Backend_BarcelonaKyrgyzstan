import { ApiOkResponse, ApiOperation, ApiParam } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
export const ApiDeleteCommentDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiParam({ name: 'commentId', type: Number }),
    ApiOperation({
      summary: 'Delete comment (Hard)',
    }),
    ApiOkResponse({
      description: 'Returns the delete message',
      content: {
        'application/json': {
          example: { message: 'News Deleted Successfully.' },
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
