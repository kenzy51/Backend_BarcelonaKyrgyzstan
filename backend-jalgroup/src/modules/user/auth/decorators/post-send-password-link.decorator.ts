import {
  ApiOkResponse,
  ApiOperation,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';

export const ApiPostSendPasswordLink = (): ReturnType<typeof applyDecorators> =>
  applyDecorators(
    ApiOperation({ summary: 'Send Reset Link To Email' }),
    ApiUnauthorizedResponse({
      description: 'Returned when the reset link is invalid',
      content: {
        'application/json': {
          example: {
            statusCode: 500,
            message: 'Invalid token',
          },
        },
      },
    }),
    ApiOkResponse({
      description: 'Returned when the link is valid.',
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
