import { ApiOkResponse, ApiOperation, ApiParam } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_VIDEOS } from '@shared/utils';
import { VideosInterceptor } from '@src/modules/admin/video/interceptors';
export const ApiGetVideoIdDecorator = (): ReturnType<typeof applyDecorators> =>
  applyDecorators(
    UseInterceptors(VideosInterceptor),
    ApiOperation({
      summary: 'Find the videos by Id',
    }),
    ApiParam({ name: 'id' }),
    ApiOkResponse({
      description: 'Returns the videos',
      content: {
        'application/json': {
          example: EXAMPLE_VIDEOS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
