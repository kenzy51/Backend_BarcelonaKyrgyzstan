import { ApiOkResponse, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_MUSEUMS } from '@shared/utils';
export const ApiGetListMuseumsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiQuery({ name: 'skip', type: Number, required: false }),
    ApiQuery({ name: 'limit', type: Number, required: false }),
    ApiQuery({ name: 'museum_type', type: String, required: false }),
    ApiOperation({
      summary: 'Find list of museums',
    }),
    ApiOkResponse({
      description: 'Returns the museums',
      content: {
        'application/json': {
          example: [EXAMPLE_MUSEUMS],
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
