import { ApiOkResponse, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_PRODUCT_CATEGORIES } from '@shared/utils';
export const ApiGetListProductCategoriesDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiQuery({ name: 'skip', type: Number, required: false }),
    ApiQuery({ name: 'limit', type: Number, required: false }),
    ApiQuery({ name: 'isRecommendation', type: Boolean, required: false }),
    ApiOperation({
      summary: 'Find list of product categories',
    }),
    ApiOkResponse({
      description: 'Returns the product categories',
      content: {
        'application/json': {
          example: {
            amount: 1,
            items: [EXAMPLE_PRODUCT_CATEGORIES],
          },
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
