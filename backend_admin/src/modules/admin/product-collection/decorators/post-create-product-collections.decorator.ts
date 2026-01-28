import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_PRODUCT_COLLECTIONS } from '@shared/utils';
import { CreateProductCollectionsInterceptor } from '@modules/admin/product-collection/interceptors';
export const ApiPostCreateProductCollectionsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(CreateProductCollectionsInterceptor),
    ApiOperation({ summary: 'Create ProductCollections' }),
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
