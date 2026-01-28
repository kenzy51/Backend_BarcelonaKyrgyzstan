import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_USERS } from '@shared/utils';
import { UsersInterceptor } from '@src/modules/admin/user/interceptors';
export const ApiGetUsersIdDecorator = (): ReturnType<typeof applyDecorators> =>
  applyDecorators(
    UseInterceptors(UsersInterceptor),
    ApiOperation({
      summary: 'Find the users by Id',
    }),
    ApiOkResponse({
      description: 'Returns the users',
      content: {
        'application/json': {
          example: EXAMPLE_USERS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
