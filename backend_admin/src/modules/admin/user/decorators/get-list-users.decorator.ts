import { ApiOkResponse, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_USERS } from '@shared/utils';
export const ApiGetListUsersDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiQuery({ name: 'skip', type: Number, required: false }),
    ApiQuery({ name: 'limit', type: Number, required: false }),
    ApiQuery({ name: 'status', type: String, required: false }),
    ApiOperation({
      summary: 'Find list of users',
    }),
    ApiOkResponse({
      description: 'Returns the users',
      content: {
        'application/json': {
          example: [EXAMPLE_USERS],
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
