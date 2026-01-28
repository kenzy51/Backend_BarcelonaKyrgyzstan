import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { DeleteJalgroupApplicationsInterceptor } from '@src/modules/admin/jalgroup-application/interceptors';
export const ApiDeleteHardJalgroupApplicationsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(DeleteJalgroupApplicationsInterceptor),
    ApiOperation({
      summary: 'Delete jalgroup application (Hard)',
    }),
    ApiOkResponse({
      description: 'Returns the delete message',
      content: {
        'application/json': {
          example: { message: 'Jalgroup Applications Deleted Successfully.' },
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
