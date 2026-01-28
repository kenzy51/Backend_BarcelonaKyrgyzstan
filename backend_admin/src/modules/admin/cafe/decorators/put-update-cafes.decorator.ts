import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_CAFES } from '@shared/utils';
import { UpdateCafesInterceptor } from '@src/modules/admin/cafe/interceptors';
export const ApiPutUpdateCafesDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(UpdateCafesInterceptor),
    ApiOperation({ summary: 'Update Cafes' }),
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
