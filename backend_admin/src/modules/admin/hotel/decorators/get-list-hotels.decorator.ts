import { ApiOkResponse, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_HOTELS } from '@shared/utils';
export const ApiGetListHotelsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiQuery({ name: 'skip', type: Number, required: false }),
    ApiQuery({ name: 'limit', type: Number, required: false }),
    ApiQuery({ name: 'hotel_type', type: String, required: false }),
    ApiOperation({
      summary: 'Find list of hotels',
    }),
    ApiOkResponse({
      description: 'Returns the hotels',
      content: {
        'application/json': {
          example: [EXAMPLE_HOTELS],
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
