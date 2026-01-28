import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_ORDERS } from '@shared/utils';
import { StatusOrdersInterceptor } from '@src/modules/admin/order/interceptors';
export const ApiPatchActiveOrdersDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(StatusOrdersInterceptor),
    ApiOperation({
      summary: 'Active orders',
    }),
    ApiOkResponse({
      description: 'Returns the updated orders',
      content: {
        'application/json': {
          example: [EXAMPLE_ORDERS],
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
