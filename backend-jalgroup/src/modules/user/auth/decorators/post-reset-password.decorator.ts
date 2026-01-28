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
          },
        },
        cookies: {
          example: {
            RTSecure: 'sadsdas.sadasdsd.asdasd',
          },
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
