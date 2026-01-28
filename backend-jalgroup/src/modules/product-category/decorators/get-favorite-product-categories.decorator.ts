import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_PRODUCT_CATEGORIES } from '@shared/utils';
export const ApiGetProductCategoriesFavoriteDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiOperation({
      summary: 'Find four favorite of product categories',
    }),
    ApiOkResponse({
      description: 'Returns the product categories',
      content: {
        'application/json': {
          example: {
            items: [EXAMPLE_PRODUCT_CATEGORIES],
          },
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
