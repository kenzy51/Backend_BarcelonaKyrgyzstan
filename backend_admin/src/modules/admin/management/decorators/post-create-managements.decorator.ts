import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_MANAGEMENTS } from '@shared/utils';
export const ApiPostCreateManagementsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiOperation({ summary: 'Create Managements' }),
    ApiOkResponse({
      description: 'Returns the managements',
      content: {
        'application/json': {
          example: EXAMPLE_MANAGEMENTS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
