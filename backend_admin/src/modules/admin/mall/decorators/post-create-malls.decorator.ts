import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_MALLS } from '@shared/utils';
import { CreateMallsInterceptor } from '@modules/admin/mall/interceptors';
export const ApiPostCreateMallsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(CreateMallsInterceptor),
    ApiOperation({ summary: 'Create Malls' }),
    ApiOkResponse({
      description: 'Returns the mall',
      content: {
        'application/json': {
          example: EXAMPLE_MALLS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
