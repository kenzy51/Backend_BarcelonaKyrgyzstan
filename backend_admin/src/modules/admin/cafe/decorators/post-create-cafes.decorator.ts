import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_CAFES } from '@shared/utils';
import { CreateCafesInterceptor } from '@modules/admin/cafe/interceptors';
export const ApiPostCreateCafesDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(CreateCafesInterceptor),
    ApiOperation({ summary: 'Create Cafes' }),
    ApiOkResponse({
      description: 'Returns the cafe',
      content: {
        'application/json': {
          example: EXAMPLE_CAFES,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
