import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_PRODUCTS } from '@shared/utils';
import { CreateProductsInterceptor } from '@modules/admin/product/interceptors';
export const ApiPostCreateProductsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(CreateProductsInterceptor),
    ApiOperation({ summary: 'Create Products' }),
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
