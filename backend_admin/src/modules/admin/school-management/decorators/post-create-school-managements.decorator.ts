import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_SCHOOL_MANAGEMENTS } from '@shared/utils';
export const ApiPostCreateSchoolManagementsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiOperation({ summary: 'Create School Managements' }),
    ApiOkResponse({
      description: 'Returns the school managements',
      content: {
        'application/json': {
          example: EXAMPLE_SCHOOL_MANAGEMENTS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
