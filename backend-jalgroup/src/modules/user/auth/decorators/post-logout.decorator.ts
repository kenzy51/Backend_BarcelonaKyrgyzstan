import {
  ApiBearerAuth,
  ApiOkResponse,
  ApiOperation,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuardRedis } from '@src/modules/auth/guards';

export const ApiPostLogout = (): ReturnType<typeof applyDecorators> =>
  applyDecorators(
    ApiBearerAuth(),
    ApiOperation({ summary: 'Log user out using their refresh token' }),
    ApiUnauthorizedResponse({
      description: 'Returned when the refresh token is invalid.',
      content: {
        'application/json': {
          example: {
            statusCode: 401,
            message: 'Unauthorized',
          },
        },
      },
    }),
    ApiOkResponse({
      description:
        'Returned when the refresh token is valid and the user has been logged out (this refresh token will now be invalid).',
      content: {
        'application/json': {
          example: {
            message: 'You logout successfully',
          },
        },
      },
    }),
    UseGuards(JwtAuthGuardRedis),
    HttpCode(HttpStatus.OK),
  );
