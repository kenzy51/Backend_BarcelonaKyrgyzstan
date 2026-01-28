import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { DeleteCafeInterceptor } from '@src/modules/admin/cafe/interceptors';
export const ApiDeleteHardCafeDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(DeleteCafeInterceptor),
    ApiOperation({
      summary: 'Delete cafe (Hard)',
    }),
    ApiOkResponse({
      description: 'Returns the delete message',
      content: {
        'application/json': {
          example: { message: 'Cafe Deleted Successfully.' },
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
