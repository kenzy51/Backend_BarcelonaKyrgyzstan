import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_PRODUCT_COLLECTIONS } from '@shared/utils';
import { UpdateProductCollectionsInterceptor } from '@src/modules/admin/product-collection/interceptors';
export const ApiPutUpdateProductCollectionsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(UpdateProductCollectionsInterceptor),
    ApiOperation({ summary: 'Update ProductCollections' }),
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
