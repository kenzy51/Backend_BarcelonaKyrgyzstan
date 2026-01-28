import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_NEWS } from '@shared/utils';
import { CreateNewsInterceptor } from '@modules/admin/news/interceptors';
export const ApiPostCreateNewsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(CreateNewsInterceptor),
    ApiOperation({ summary: 'Create News' }),
    ApiOkResponse({
      description: 'Returns the news',
      content: {
        'application/json': {
          example: EXAMPLE_NEWS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
