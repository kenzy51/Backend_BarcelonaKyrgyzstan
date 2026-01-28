import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_PRODUCT_COLLECTIONS } from '@shared/utils';
import { ProductCollectionsInterceptor } from '@src/modules/admin/product-collection/interceptors';
export const ApiGetProductCollectionsIdDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(ProductCollectionsInterceptor),
    ApiOperation({
      summary: 'Find the product collections by Id',
    }),
    ApiOkResponse({
      description: 'Returns the product collections',
      content: {
        'application/json': {
          example: EXAMPLE_PRODUCT_COLLECTIONS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
