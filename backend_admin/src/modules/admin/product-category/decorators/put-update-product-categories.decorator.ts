import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_PRODUCT_CATEGORIES } from '@shared/utils';
import { UpdateProductCategoriesInterceptor } from '@src/modules/admin/product-category/interceptors';
export const ApiPutUpdateProductCategoriesDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(UpdateProductCategoriesInterceptor),
    ApiOperation({ summary: 'Update ProductCategories' }),
    ApiOkResponse({
      description: 'Returns the product categories',
      content: {
        'application/json': {
          example: EXAMPLE_PRODUCT_CATEGORIES,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
