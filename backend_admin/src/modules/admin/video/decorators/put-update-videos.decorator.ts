import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_VIDEOS } from '@shared/utils';
import { UpdateVideosInterceptor } from '@src/modules/admin/video/interceptors';
export const ApiPutUpdateVideosDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(UpdateVideosInterceptor),
    ApiOperation({ summary: 'Update Videos' }),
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
