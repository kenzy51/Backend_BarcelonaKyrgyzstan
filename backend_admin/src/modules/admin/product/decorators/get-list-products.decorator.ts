import { ApiOkResponse, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_PRODUCTS } from '@shared/utils';
export const ApiGetListProductsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiQuery({ name: 'skip', type: Number, required: false }),
    ApiQuery({ name: 'limit', type: Number, required: false }),
    ApiQuery({ name: 'product_sex', type: String, required: false }),
    ApiQuery({ name: 'product_status', type: String, required: false }),
    ApiQuery({ name: 'status', type: String, required: false }),
    ApiQuery({ name: 'name', type: String, required: false }),
    ApiOperation({
      summary: 'Find list of products',
    }),
    ApiOkResponse({
      description: 'Returns the products',
      content: {
        'application/json': {
          example: [EXAMPLE_PRODUCTS],
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
