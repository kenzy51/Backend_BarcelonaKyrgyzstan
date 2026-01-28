import { ApiOkResponse, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_ORDERS } from '@shared/utils';
export const ApiGetListOrdersDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiQuery({ name: 'skip', type: Number, required: false }),
    ApiQuery({ name: 'limit', type: Number, required: false }),
    ApiQuery({ name: 'shipping_method', type: String, required: false }),
    ApiQuery({ name: 'payment_method', type: String, required: false }),
    ApiQuery({ name: 'status', type: String, required: false }),
    ApiQuery({ name: 'sub_status', type: String, required: false }),
    ApiOperation({
      summary: 'Find list of orders',
    }),
    ApiOkResponse({
      description: 'Returns the orders',
      content: {
        'application/json': {
          example: [EXAMPLE_ORDERS],
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
