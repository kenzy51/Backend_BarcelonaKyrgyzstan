import { ApiOkResponse, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_CAFES } from '@shared/utils';
export const ApiGetListCafesDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiQuery({ name: 'skip', type: Number, required: false }),
    ApiQuery({ name: 'limit', type: Number, required: false }),
    ApiQuery({ name: 'cafe_type', type: String, required: false }),
    ApiOperation({
      summary: 'Find list of cafes',
    }),
    ApiOkResponse({
      description: 'Returns the cafes',
      content: {
        'application/json': {
          example: [EXAMPLE_CAFES],
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
