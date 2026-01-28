import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_PRODUCTS } from '@shared/utils';
import { StatusProductsInterceptor } from '@src/modules/admin/product/interceptors';
export const ApiPatchArchiveProductsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(StatusProductsInterceptor),
    ApiOperation({
      summary: 'Archive products',
    }),
    ApiOkResponse({
      description: 'Returns the updated products',
      content: {
        'application/json': {
          example: [EXAMPLE_PRODUCTS],
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
