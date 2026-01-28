import {
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
} from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_PRODUCT_CATEGORIES } from '@shared/utils';
import { ProductCategoriesInterceptor } from '@src/modules/product-category/interceptors';
export const ApiGetProductCategoriesIdDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(ProductCategoriesInterceptor),
    ApiParam({
      name: 'id',
      example: 1,
    }),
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
    ApiNotFoundResponse({
      description: 'Returns the product category not found',
      content: {
        'application/json': {
          example: {
            statusCode: 404,
            message: 'Product Categories Not Found',
            error: 'Not Found',
          },
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
