import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_CAFES } from '@shared/utils';
import { CafesInterceptor } from '@src/modules/admin/cafe/interceptors';
export const ApiGetCafeIdDecorator = (): ReturnType<typeof applyDecorators> =>
  applyDecorators(
    UseInterceptors(CafesInterceptor),
    ApiOperation({
      summary: 'Find the cafes by Id',
    }),
    ApiOkResponse({
      description: 'Returns the cafes',
      content: {
        'application/json': {
          example: EXAMPLE_CAFES,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
