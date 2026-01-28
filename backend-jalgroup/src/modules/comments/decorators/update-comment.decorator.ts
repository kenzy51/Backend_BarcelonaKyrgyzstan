import { ApiOkResponse, ApiOperation, ApiParam } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
export const ApiUpdateCommentDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiParam({ name: 'commentId', type: Number }),
    ApiOperation({
      summary: 'Update comment',
    }),
    ApiOkResponse({
      description: 'Returns the update comment',
      content: {
        'application/json': {},
      },
    }),
    HttpCode(HttpStatus.OK),
  );
