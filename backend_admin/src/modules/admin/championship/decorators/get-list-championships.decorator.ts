import { ApiOkResponse, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_CHAMPIONSHIPS } from '@shared/utils';
export const ApiGetListChampionshipsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiQuery({ name: 'skip', type: Number, required: false }),
    ApiQuery({ name: 'limit', type: Number, required: false }),
    ApiQuery({ name: 'championship_type', type: String, required: false }),
    ApiOperation({
      summary: 'Find list of championships',
    }),
    ApiOkResponse({
      description: 'Returns the championships',
      content: {
        'application/json': {
          example: [EXAMPLE_CHAMPIONSHIPS],
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
