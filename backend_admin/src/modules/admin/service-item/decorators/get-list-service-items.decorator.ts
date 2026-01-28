import { ApiOkResponse, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_SERVICE_ITEMS } from '@shared/utils';
export const ApiGetListServiceItemsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiQuery({ name: 'skip', type: Number, required: false }),
    ApiQuery({ name: 'limit', type: Number, required: false }),
    ApiOperation({
      summary: 'Find list of Service Items',
    }),
    ApiOkResponse({
      description: 'Returns the Service Items',
      content: {
        'application/json': {
          example: [EXAMPLE_SERVICE_ITEMS],
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
