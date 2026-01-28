import { ApiOkResponse, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_JALGROUP_APPLICATIONS } from '@shared/utils';
export const ApiGetListJalgroupApplicationsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiQuery({ name: 'skip', type: Number, required: false }),
    ApiQuery({ name: 'limit', type: Number, required: false }),
    ApiOperation({
      summary: 'Find list of jalgroup applications',
    }),
    ApiOkResponse({
      description: 'Returns the jalgroup applications',
      content: {
        'application/json': {
          example: [EXAMPLE_JALGROUP_APPLICATIONS],
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
