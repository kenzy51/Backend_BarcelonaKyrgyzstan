import { ApiOkResponse, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_SCHOOLS } from '@shared/utils';
export const ApiGetListSchoolsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiQuery({ name: 'skip', type: Number, required: false }),
    ApiQuery({ name: 'limit', type: Number, required: false }),
    ApiQuery({ name: 'school_type', type: String, required: false }),
    ApiOperation({
      summary: 'Find list of schools',
    }),
    ApiOkResponse({
      description: 'Returns the schools',
      content: {
        'application/json': {
          example: [EXAMPLE_SCHOOLS],
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
