import { ApiOkResponse, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_ADMINS } from '@shared/utils';
export const ApiGetListAdminsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiQuery({ name: 'skip', type: Number, required: false }),
    ApiQuery({ name: 'limit', type: Number, required: false }),
    ApiOperation({
      summary: 'Find list of admins',
    }),
    ApiOkResponse({
      description: 'Returns the admins',
      content: {
        'application/json': {
          example: [EXAMPLE_ADMINS],
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
