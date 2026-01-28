import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_SERVICE_ITEMS } from '@shared/utils';
import { UpdateServiceItemsInterceptor } from '@src/modules/admin/service-item/interceptors';
export const ApiPutUpdateServiceItemsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(UpdateServiceItemsInterceptor),
    ApiOperation({ summary: 'Update Service Items' }),
    ApiOkResponse({
      description: 'Returns the service items',
      content: {
        'application/json': {
          example: EXAMPLE_SERVICE_ITEMS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
