import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_MUSEUMS } from '@shared/utils';
import { MuseumsInterceptor } from '@src/modules/admin/museum/interceptors';
export const ApiGetMuseumIdDecorator = (): ReturnType<typeof applyDecorators> =>
  applyDecorators(
    UseInterceptors(MuseumsInterceptor),
    ApiOperation({
      summary: 'Find the museums by Id',
    }),
    ApiOkResponse({
      description: 'Returns the museums',
      content: {
        'application/json': {
          example: EXAMPLE_MUSEUMS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
