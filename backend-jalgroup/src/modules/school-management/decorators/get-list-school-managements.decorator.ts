import { ApiOkResponse, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_SCHOOL_MANAGEMENTS } from '@shared/utils';
export const ApiGetListSchoolManagementsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiQuery({ name: 'skip', type: Number, required: false }),
    ApiQuery({ name: 'limit', type: Number, required: false }),
    ApiQuery({
      name: 'school_management_type',
      type: String,
      required: false,
    }),
    ApiOperation({
      summary: 'Find list of school managements',
    }),
    ApiOkResponse({
      description: 'Returns the school managements',
      content: {
        'application/json': {
          example: {
            amount: 1,
            items: [EXAMPLE_SCHOOL_MANAGEMENTS],
          },
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
