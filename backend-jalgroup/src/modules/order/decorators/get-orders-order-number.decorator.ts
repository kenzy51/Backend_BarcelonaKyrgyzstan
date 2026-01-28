import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_ORDERS } from '@shared/utils';
import { OrderNumberInterceptor } from '@src/modules/order/interceptors';
export const ApiGetOrdersOrderNumberDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(OrderNumberInterceptor),
    ApiOperation({
      summary: 'Find the order by order number',
    }),
    ApiOkResponse({
      description: 'Returns the order',
      content: {
        'application/json': {
          example: EXAMPLE_ORDERS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
