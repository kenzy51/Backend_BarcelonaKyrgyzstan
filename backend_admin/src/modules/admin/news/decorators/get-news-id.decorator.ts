import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_NEWS } from '@shared/utils';
import { NewsInterceptor } from '@src/modules/admin/news/interceptors';
export const ApiGetNewsIdDecorator = (): ReturnType<typeof applyDecorators> =>
  applyDecorators(
    UseInterceptors(NewsInterceptor),
    ApiOperation({
      summary: 'Find the news by Id',
    }),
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
