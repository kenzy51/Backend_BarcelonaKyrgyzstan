import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_ACTUAL_QUANTITY } from '@shared/utils';
export const ApiActualQuantityDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiOperation({ summary: 'Create Orders' }),
    ApiOkResponse({
      description: 'Returns the orders',
      content: {
        'application/json': {
          example: EXAMPLE_ACTUAL_QUANTITY,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
