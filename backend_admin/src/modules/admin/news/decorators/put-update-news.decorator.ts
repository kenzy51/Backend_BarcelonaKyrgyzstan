import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_NEWS } from '@shared/utils';
import { UpdateNewsInterceptor } from '@modules/admin/news/interceptors/update-news.interceptor';
export const ApiPutUpdateNewsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(UpdateNewsInterceptor),
    ApiOperation({ summary: 'Update News' }),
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
