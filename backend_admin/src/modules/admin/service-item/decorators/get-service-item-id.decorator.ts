import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_SERVICE_ITEMS } from '@shared/utils';
import { ServiceItemsInterceptor } from '@src/modules/admin/service-item/interceptors';
export const ApiGetServiceItemIdDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(ServiceItemsInterceptor),
    ApiOperation({
      summary: 'Find the Service Item by Id',
    }),
    ApiOkResponse({
      description: 'Returns the Service Items',
      content: {
        'application/json': {
          example: EXAMPLE_SERVICE_ITEMS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
