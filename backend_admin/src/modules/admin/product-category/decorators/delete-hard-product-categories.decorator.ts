import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { DeleteProductCategoriesInterceptor } from '@src/modules/admin/product-category/interceptors';
export const ApiDeleteHardProductCategoriesDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(DeleteProductCategoriesInterceptor),
    ApiOperation({
      summary: 'Delete news (Hard)',
    }),
    ApiOkResponse({
      description: 'Returns the delete message',
      content: {
        'application/json': {
          example: { message: 'ProductCategories Deleted Successfully.' },
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
