import { ApiOkResponse, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_PROJECTS } from '@shared/utils';
export const ApiGetListProjectsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiQuery({ name: 'skip', type: Number, required: false }),
    ApiQuery({ name: 'limit', type: Number, required: false }),
    ApiOperation({
      summary: 'Find list of projects',
    }),
    ApiOkResponse({
      description: 'Returns the projects',
      content: {
        'application/json': {
          example: {
            amount: 1,
            items: [EXAMPLE_PROJECTS],
          },
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
