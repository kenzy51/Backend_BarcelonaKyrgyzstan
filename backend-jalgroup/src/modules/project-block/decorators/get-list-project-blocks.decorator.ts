import { ApiOkResponse, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_PROJECT_BLOCKS } from '@shared/utils';
export const ApiGetListProjectBlocksDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiQuery({ name: 'skip', type: Number, required: false }),
    ApiQuery({ name: 'limit', type: Number, required: false }),
    ApiOperation({
      summary: 'Find list of project blocks',
    }),
    ApiOkResponse({
      description: 'Returns the project blocks',
      content: {
        'application/json': {
          example: {
            amount: 1,
            items: [EXAMPLE_PROJECT_BLOCKS],
          },
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
