import { ApiOkResponse, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_TRAINERS } from '@shared/utils';
export const ApiGetListTrainersDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiQuery({ name: 'skip', type: Number, required: false }),
    ApiQuery({ name: 'limit', type: Number, required: false }),
    ApiQuery({ name: 'status', type: String, required: false }),
    ApiQuery({ name: 'trainer_type', type: String, required: false }),
    ApiOperation({
      summary: 'Find list of trainers',
    }),
    ApiOkResponse({
      description: 'Returns the trainers',
      content: {
        'application/json': {
          example: [EXAMPLE_TRAINERS],
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
