import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_PRODUCTS } from '@shared/utils';
import { UpdateProductsInterceptor } from '@src/modules/admin/product/interceptors';
export const ApiPatchChangeProductAvailabnessDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(UpdateProductsInterceptor),
    ApiOperation({
      summary: 'Change product available status',
    }),
    ApiOkResponse({
      description: 'Returns the product',
      content: {
        'application/json': {
          example: EXAMPLE_PRODUCTS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
