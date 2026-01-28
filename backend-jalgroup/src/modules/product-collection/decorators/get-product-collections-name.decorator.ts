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
import { EXAMPLE_PRODUCT_COLLECTIONS } from '@shared/utils';
import { ProductCollectionsInterceptor } from '@src/modules/product-collection/interceptors';
export const ApiGetProductCollectionsNameDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(ProductCollectionsInterceptor),
    ApiParam({
      name: 'name',
      example: 't-shirt',
    }),
    ApiOperation({
      summary: 'Find the product collections by Name',
    }),
    ApiOkResponse({
      description: 'Returns the product collections',
      content: {
        'application/json': {
          example: EXAMPLE_PRODUCT_COLLECTIONS,
        },
      },
    }),
    ApiNotFoundResponse({
      description: 'Returns the product collection not found',
      content: {
        'application/json': {
          example: {
            statusCode: 404,
            message: 'Product Collections Not Found',
            error: 'Not Found',
          },
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
