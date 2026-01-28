import { ApiOkResponse, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_APARTMENTS } from '@shared/utils';
export const ApiGetListApartmentsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiQuery({ name: 'skip', type: Number, required: false }),
    ApiQuery({ name: 'limit', type: Number, required: false }),
    ApiQuery({ name: 'apartment_type', type: String, required: false }),
    ApiOperation({
      summary: 'Find list of apartments',
    }),
    ApiOkResponse({
      description: 'Returns the apartments',
      content: {
        'application/json': {
          example: [EXAMPLE_APARTMENTS],
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
