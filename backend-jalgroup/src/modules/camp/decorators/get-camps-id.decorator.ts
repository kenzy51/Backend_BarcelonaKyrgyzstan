import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_CAMPS } from '@shared/utils';
import { CampsInterceptor } from '@src/modules/camp/interceptors';
export const ApiGetCampsIdDecorator = (): ReturnType<typeof applyDecorators> =>
  applyDecorators(
    UseInterceptors(CampsInterceptor),
    ApiOperation({
      summary: 'Find the camps by Id',
    }),
    ApiOkResponse({
      description: 'Returns the camps',
      content: {
        'application/json': {
          example: EXAMPLE_CAMPS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
