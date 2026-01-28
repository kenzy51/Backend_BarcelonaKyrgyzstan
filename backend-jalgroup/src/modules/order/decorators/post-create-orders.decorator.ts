import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_ORDERS } from '@shared/utils';
export const ApiPostCreateOrdersDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiOperation({ summary: 'Create Orders' }),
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
