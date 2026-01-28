import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_USERS } from '@shared/utils';
import { StatusUsersInterceptor } from '@src/modules/admin/user/interceptors';
export const ApiPatchArchiveUsersDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(StatusUsersInterceptor),
    ApiOperation({
      summary: 'Archive users',
    }),
    ApiOkResponse({
      description: 'Returns the updated users',
      content: {
        'application/json': {
          example: [EXAMPLE_USERS],
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
