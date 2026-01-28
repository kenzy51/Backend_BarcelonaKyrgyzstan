import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_VIDEOS } from '@shared/utils';
export const ApiPostCreateVideosDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiOperation({ summary: 'Create Videos' }),
    ApiOkResponse({
      description: 'Returns the video',
      content: {
        'application/json': {
          example: EXAMPLE_VIDEOS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
