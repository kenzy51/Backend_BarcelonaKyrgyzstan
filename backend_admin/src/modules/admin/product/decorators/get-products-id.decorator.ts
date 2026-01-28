import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_PRODUCTS } from '@shared/utils';
import { ProductsInterceptor } from '@src/modules/admin/product/interceptors';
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
    HttpCode(HttpStatus.OK),
  );
