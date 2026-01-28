import { ApiOkResponse, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_VIDEOS } from '@shared/utils';
export const ApiGetListVideosDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiQuery({ name: 'skip', type: Number, required: false }),
    ApiQuery({ name: 'limit', type: Number, required: false }),
    ApiOperation({
      summary: 'Find list of videos',
    }),
    ApiOkResponse({
      description: 'Returns the videos',
      content: {
        'application/json': {
          example: [EXAMPLE_VIDEOS],
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
