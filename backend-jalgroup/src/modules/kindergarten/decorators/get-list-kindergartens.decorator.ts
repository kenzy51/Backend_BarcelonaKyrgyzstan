import { ApiOkResponse, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_KINDERGARTENS } from '@shared/utils';
export const ApiGetListKindergartensDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiQuery({ name: 'skip', type: Number, required: false }),
    ApiQuery({ name: 'limit', type: Number, required: false }),
    ApiQuery({ name: 'kindergarten_type', type: String, required: false }),
    ApiOperation({
      summary: 'Find list of kindergartens',
    }),
    ApiOkResponse({
      description: 'Returns the kindergartens',
      content: {
        'application/json': {
          example: [EXAMPLE_KINDERGARTENS],
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
