import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_ADMINS } from '@shared/utils';
export const ApiPostResetPasswordAdminsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiOperation({ summary: 'Reset Password' }),
    ApiOkResponse({
      description: 'Reset Password',
      content: {
        'application/json': {
          example: EXAMPLE_ADMINS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
