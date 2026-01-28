import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_SERVICE_ITEMS } from '@shared/utils';
import { CreateServiceItemsInterceptor } from '@modules/admin/service-item/interceptors';
export const ApiPostCreateServiceItemsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(CreateServiceItemsInterceptor),
    ApiOperation({ summary: 'Create Service Items' }),
    ApiOkResponse({
      description: 'Returns the service item',
      content: {
        'application/json': {
          example: EXAMPLE_SERVICE_ITEMS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
