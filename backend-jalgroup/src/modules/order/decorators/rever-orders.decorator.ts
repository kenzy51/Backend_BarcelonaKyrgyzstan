import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_ORDERS } from '@shared/utils';
export const ApiRevertOrdersDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiOperation({ summary: 'Revert Orders' }),
    ApiOkResponse({
      description: 'Returns the orders',
      content: {
        'application/json': {
          example: EXAMPLE_ORDERS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
