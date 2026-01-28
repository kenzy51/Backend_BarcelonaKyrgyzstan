import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { DeleteNewsInterceptor } from '@src/modules/admin/news/interceptors';
export const ApiDeleteHardNewsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(DeleteNewsInterceptor),
    ApiOperation({
      summary: 'Delete news (Hard)',
    }),
    ApiOkResponse({
      description: 'Returns the delete message',
      content: {
        'application/json': {
          example: { message: 'News Deleted Successfully.' },
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
