import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_PRODUCT_CATEGORIES } from '@shared/utils';
import { CreateProductCategoriesInterceptor } from '@modules/admin/product-category/interceptors';
export const ApiPostCreateProductCategoriesDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(CreateProductCategoriesInterceptor),
    ApiOperation({ summary: 'Create ProductCategories' }),
    ApiOkResponse({
      description: 'Returns the products',
      content: {
        'application/json': {
          example: EXAMPLE_PRODUCT_CATEGORIES,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
