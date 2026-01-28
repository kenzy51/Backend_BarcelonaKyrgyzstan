import { ApiOkResponse, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_PRODUCTS } from '@shared/utils';

export const ApiGetListProductsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiQuery({ name: 'skip', type: Number, required: false }),
    ApiQuery({ name: 'limit', type: Number, required: false }),
    ApiQuery({ name: 'sort', type: String, required: false }),
    ApiQuery({ name: 'color', type: String, required: false }),
    ApiQuery({ name: 'product_sex', type: String, required: false }),
    ApiQuery({ name: 'categoryId', type: Number, required: false }),
    ApiQuery({ name: 'collectionId', type: Number, required: false }),
    ApiOperation({
      summary: 'Find list of products',
    }),
    ApiOkResponse({
      description: 'Returns the products',
      content: {
        'application/json': {
          example: {
            amount: 1,
            items: [EXAMPLE_PRODUCTS],
          },
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
