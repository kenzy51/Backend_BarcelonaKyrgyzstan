import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { DeleteServiceItemInterceptor } from '@src/modules/admin/service-item/interceptors';
export const ApiDeleteHardServiceItemDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(DeleteServiceItemInterceptor),
    ApiOperation({
      summary: 'Delete service item (Hard)',
    }),
    ApiOkResponse({
      description: 'Returns the delete message',
      content: {
        'application/json': {
          example: { message: 'Service Item Deleted Successfully.' },
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
