import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_ADMINS } from '@shared/utils';
import { AdminsInterceptor } from '@src/modules/admin/admin/interceptors';
export const ApiGetAdminsIdDecorator = (): ReturnType<typeof applyDecorators> =>
  applyDecorators(
    UseInterceptors(AdminsInterceptor),
    ApiOperation({
      summary: 'Find the admins by Id',
    }),
    ApiOkResponse({
      description: 'Returns the admins',
      content: {
        'application/json': {
          example: EXAMPLE_ADMINS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
