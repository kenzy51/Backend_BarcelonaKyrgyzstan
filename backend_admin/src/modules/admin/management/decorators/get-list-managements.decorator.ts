import { ApiOkResponse, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_MANAGEMENTS } from '@shared/utils';
export const ApiGetListManagementsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiQuery({ name: 'skip', type: Number, required: false }),
    ApiQuery({ name: 'limit', type: Number, required: false }),
    ApiQuery({ name: 'status', type: String, required: false }),
    ApiQuery({ name: 'management_type', type: String, required: false }),
    ApiOperation({
      summary: 'Find list of managements',
    }),
    ApiOkResponse({
      description: 'Returns the managements',
      content: {
        'application/json': {
          example: [EXAMPLE_MANAGEMENTS],
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
