import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_TRAINERS } from '@shared/utils';
export const ApiPostCreateTrainersDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiOperation({ summary: 'Create Trainers' }),
    ApiOkResponse({
      description: 'Returns the trainers',
      content: {
        'application/json': {
          example: EXAMPLE_TRAINERS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
