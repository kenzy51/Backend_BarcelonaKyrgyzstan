import {
  HttpCode,
  HttpStatus,
  UseGuards,
  applyDecorators,
} from '@nestjs/common';
import {
  ApiCookieAuth,
  ApiForbiddenResponse,
  ApiOkResponse,
  ApiOperation,
} from '@nestjs/swagger';
import { JwtAuthGuardRedisRefresh } from '@src/modules/auth/guards';

export const ApiRefreshDecorator = (): ReturnType<typeof applyDecorators> =>
  applyDecorators(
    ApiOperation({ summary: 'Log in using email and password' }),
    ApiForbiddenResponse({
      description: 'Returned when the credentials are invalid.',
      content: {
        'application/json': {
          example: {
            statusCode: 403,
            error: 'Forbidden',
          },
        },
      },
    }),
    ApiOkResponse({
      description: 'Returned when the credentials are valid.',
      content: {
        'application/json': {
          example: {
            accessToken: 'nyarlathotep.sgfbgerwqf.fdwadvfw',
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
    UseGuards(JwtAuthGuardRedisRefresh),
    ApiCookieAuth(),
  );
