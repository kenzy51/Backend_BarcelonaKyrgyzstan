import { ApiOkResponse, ApiOperation, ApiParam } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_NEWS } from '@shared/utils';
import { NewsInterceptor } from '@src/modules/news/interceptors';
export const ApiGetNewsIdDecorator = (): ReturnType<typeof applyDecorators> =>
  applyDecorators(
    ApiParam({ name: 'id', type: String }),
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
