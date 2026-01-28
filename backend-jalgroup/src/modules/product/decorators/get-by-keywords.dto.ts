import { ApiOkResponse, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_PRODUCTS } from '@shared/utils';

export const ApiGetByKeywordsProductsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiOperation({ summary: 'Get Product by keywords' }),
    ApiQuery({ name: 'skip', type: Number, required: false }),
    ApiQuery({ name: 'limit', type: Number, required: false }),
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
