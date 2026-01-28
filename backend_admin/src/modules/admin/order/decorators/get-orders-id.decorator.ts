import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_ORDERS } from '@shared/utils';
import { OrdersInterceptor } from '@src/modules/admin/order/interceptors';
export const ApiGetOrdersIdDecorator = (): ReturnType<typeof applyDecorators> =>
  applyDecorators(
    UseInterceptors(OrdersInterceptor),
    ApiOperation({
      summary: 'Find the order by Id',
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
