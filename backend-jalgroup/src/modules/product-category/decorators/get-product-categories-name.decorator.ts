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
import { ProductCategoriesNameInterceptor } from '@src/modules/product-category/interceptors';
export const ApiGetProductCategoriesNameDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(ProductCategoriesNameInterceptor),
    ApiParam({
      name: 'name',
      example: 't-shirt',
    }),
    ApiOperation({
      summary: 'Find the product categories by Name',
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
