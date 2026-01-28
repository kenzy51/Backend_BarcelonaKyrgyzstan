import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_FUNDERS } from '@shared/utils';
import { CafesInterceptor } from '@src/modules/cafe/interceptors';
export const ApiGetCafesIdDecorator = (): ReturnType<typeof applyDecorators> =>
  applyDecorators(
    UseInterceptors(CafesInterceptor),
    ApiOperation({
      summary: 'Find the cafes by Id',
    }),
    ApiOkResponse({
      description: 'Returns the cafes',
      content: {
        'application/json': {
          example: EXAMPLE_FUNDERS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
