import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { DeleteVideoInterceptor } from '@src/modules/admin/video/interceptors';
export const ApiDeleteHardVideoDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(DeleteVideoInterceptor),
    ApiOperation({
      summary: 'Delete video (Hard)',
    }),
    ApiOkResponse({
      description: 'Returns the delete message',
      content: {
        'application/json': {
          example: { message: 'Video Deleted Successfully.' },
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
