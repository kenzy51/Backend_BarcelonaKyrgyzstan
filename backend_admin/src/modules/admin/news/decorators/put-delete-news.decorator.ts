import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_NEWS } from '@shared/utils';
import { StatusNewsInterceptor } from '@src/modules/admin/news/interceptors';
export const ApiPutDeleteNewsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(StatusNewsInterceptor),
    ApiOperation({
      summary: 'Delete news (Soft)',
    }),
    ApiOkResponse({
      description: 'Returns the updated news',
      content: {
        'application/json': {
          example: [EXAMPLE_NEWS],
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
