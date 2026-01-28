import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';

export const ApiPostResetPasswordDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiOperation({ summary: 'Reset Password' }),
    ApiOkResponse({
      description: 'Returned when the password reset successfully.',
      content: {
        'application/json': {
          example: {
            accessToken: 'dasafasfas',
            refreshToken: 'zafafetmt',
          },
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
