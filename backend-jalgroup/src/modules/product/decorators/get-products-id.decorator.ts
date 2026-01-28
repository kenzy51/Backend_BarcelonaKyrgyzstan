import {
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
} from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_PRODUCTS } from '@shared/utils';
import { ProductsInterceptor } from '../interceptors';
export const ApiGetProductsIdDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(ProductsInterceptor),
    ApiOperation({
      summary: 'Find the products by Id',
    }),
    ApiOkResponse({
      description: 'Returns the products',
      content: {
        'application/json': {
          example: EXAMPLE_PRODUCTS,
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
