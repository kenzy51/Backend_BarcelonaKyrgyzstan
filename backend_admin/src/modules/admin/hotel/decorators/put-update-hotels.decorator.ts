import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_HOTELS } from '@shared/utils';
import { UpdateHotelsInterceptor } from '@src/modules/admin/hotel/interceptors';
export const ApiPutUpdateHotelsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(UpdateHotelsInterceptor),
    ApiOperation({ summary: 'Update Hotels' }),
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
