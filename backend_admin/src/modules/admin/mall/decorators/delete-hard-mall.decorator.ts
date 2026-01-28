import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { DeleteMallInterceptor } from '@src/modules/admin/mall/interceptors';
export const ApiDeleteHardMallDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(DeleteMallInterceptor),
    ApiOperation({
      summary: 'Delete mall (Hard)',
    }),
    ApiOkResponse({
      description: 'Returns the delete message',
      content: {
        'application/json': {
          example: { message: 'Mall Deleted Successfully.' },
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
