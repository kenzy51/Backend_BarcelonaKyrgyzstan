import { ApiOkResponse, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_APPLICATIONS } from '@shared/utils';
export const ApiGetListApplicationsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiQuery({ name: 'skip', type: Number, required: false }),
    ApiQuery({ name: 'limit', type: Number, required: false }),
    ApiOperation({
      summary: 'Find list of applications',
    }),
    ApiOkResponse({
      description: 'Returns the applications',
      content: {
        'application/json': {
          example: [EXAMPLE_APPLICATIONS],
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
