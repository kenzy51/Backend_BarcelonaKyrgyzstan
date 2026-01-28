import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { DeleteProductCollectionsInterceptor } from '@src/modules/admin/product-collection/interceptors';
export const ApiDeleteHardProductCollectionsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(DeleteProductCollectionsInterceptor),
    ApiOperation({
      summary: 'Delete news (Hard)',
    }),
    ApiOkResponse({
      description: 'Returns the delete message',
      content: {
        'application/json': {
          example: { message: 'ProductCollections Deleted Successfully.' },
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
