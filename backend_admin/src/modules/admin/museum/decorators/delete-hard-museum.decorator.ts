import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { DeleteMuseumInterceptor } from '@src/modules/admin/museum/interceptors';
export const ApiDeleteHardMuseumDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(DeleteMuseumInterceptor),
    ApiOperation({
      summary: 'Delete museum (Hard)',
    }),
    ApiOkResponse({
      description: 'Returns the delete message',
      content: {
        'application/json': {
          example: { message: 'Museum Deleted Successfully.' },
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
