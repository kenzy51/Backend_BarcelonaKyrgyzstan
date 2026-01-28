import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { DeleteFinreportInterceptor } from '@src/modules/admin/finreport/interceptors';
export const ApiDeleteHardFinreportDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(DeleteFinreportInterceptor),
    ApiOperation({
      summary: 'Delete finreport (Hard)',
    }),
    ApiOkResponse({
      description: 'Returns the delete message',
      content: {
        'application/json': {
          example: { message: 'Finreport Deleted Successfully.' },
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
