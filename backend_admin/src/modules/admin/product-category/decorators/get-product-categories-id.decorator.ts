import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_PRODUCT_CATEGORIES } from '@shared/utils';
import { ProductCategoriesInterceptor } from '@src/modules/admin/product-category/interceptors';
export const ApiGetProductCategoriesIdDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(ProductCategoriesInterceptor),
    ApiOperation({
      summary: 'Find the product categories by Id',
    }),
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
