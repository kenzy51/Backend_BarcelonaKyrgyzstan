import { ApiOkResponse, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_PRODUCT_COLLECTIONS } from '@shared/utils';
export const ApiGetListProductCollectionsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiQuery({ name: 'skip', type: Number, required: false }),
    ApiQuery({ name: 'limit', type: Number, required: false }),
    ApiOperation({
      summary: 'Find list of product collections',
    }),
    ApiOkResponse({
      description: 'Returns the product collections',
      content: {
        'application/json': {
          example: [EXAMPLE_PRODUCT_COLLECTIONS],
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
