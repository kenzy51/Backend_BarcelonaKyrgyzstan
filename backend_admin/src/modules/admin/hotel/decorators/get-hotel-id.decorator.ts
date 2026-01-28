import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_HOTELS } from '@shared/utils';
import { HotelsInterceptor } from '@src/modules/admin/hotel/interceptors';
export const ApiGetHotelIdDecorator = (): ReturnType<typeof applyDecorators> =>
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
