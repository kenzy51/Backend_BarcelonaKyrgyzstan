import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_HOTELS } from '@shared/utils';
import { CreateHotelsInterceptor } from '@modules/admin/hotel/interceptors';
export const ApiPostCreateHotelsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(CreateHotelsInterceptor),
    ApiOperation({ summary: 'Create Hotels' }),
    ApiOkResponse({
      description: 'Returns the hotel',
      content: {
        'application/json': {
          example: EXAMPLE_HOTELS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
