import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_HOTELS } from '@shared/utils';
import { HotelsInterceptor } from '@src/modules/hotel/interceptors';
export const ApiGetHotelsIdDecorator = (): ReturnType<typeof applyDecorators> =>
  applyDecorators(
    UseInterceptors(HotelsInterceptor),
    ApiOperation({
      summary: 'Find the hotels by Id',
    }),
    ApiOkResponse({
      description: 'Returns the hotels',
      content: {
        'application/json': {
          example: EXAMPLE_HOTELS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
