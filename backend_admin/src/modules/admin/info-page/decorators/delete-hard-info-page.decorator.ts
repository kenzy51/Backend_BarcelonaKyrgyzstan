import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { DeleteInfoPageInterceptor } from '@src/modules/admin/info-page/interceptors';
export const ApiDeleteHardInfoPageDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(DeleteInfoPageInterceptor),
    ApiOperation({
      summary: 'Delete info page (Hard)',
    }),
    ApiOkResponse({
      description: 'Returns the delete message',
      content: {
        'application/json': {
          example: { message: 'Info Page Deleted Successfully.' },
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
