import { ApiOkResponse, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_FUNDERS } from '@shared/utils';
export const ApiGetListFundersDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiQuery({ name: 'skip', type: Number, required: false }),
    ApiQuery({ name: 'limit', type: Number, required: false }),
    ApiQuery({ name: 'status', type: String, required: false }),
    ApiQuery({ name: 'funder_type', type: String, required: false }),
    ApiOperation({
      summary: 'Find list of funders',
    }),
    ApiOkResponse({
      description: 'Returns the funders',
      content: {
        'application/json': {
          example: [EXAMPLE_FUNDERS],
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
