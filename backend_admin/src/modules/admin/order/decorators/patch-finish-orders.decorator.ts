import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_ORDERS } from '@shared/utils';
import { StatusOrdersInterceptor } from '@src/modules/admin/order/interceptors';
export const ApiPatchFinishOrdersDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(StatusOrdersInterceptor),
    ApiOperation({
      summary: 'Finish orders',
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
