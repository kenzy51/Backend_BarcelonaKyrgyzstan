import {
  ApiBody,
  ApiForbiddenResponse,
  ApiOkResponse,
  ApiOperation,
  ApiResponse,
} from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';

export const ApiPostLogin = (): ReturnType<typeof applyDecorators> =>
  applyDecorators(
    ApiOperation({ summary: 'Log in using email and password' }),
    ApiBody({
      required: true,
      examples: {
        test: {
          summary: 'A testing example.',
          value: {
            email: 'test@user.com',
            password: 'IR1descence!',
          },
        },
      },
    }),
    ApiForbiddenResponse({
      description: 'Returned when the credentials are invalid.',
      content: {
        'application/json': {
          example: {
            statusCode: 403,
            message: 'Wrong password or email',
            error: 'Forbidden',
          },
        },
      },
    }),
    ApiResponse({
      description: 'Returned when the credentials are invalid.',
      content: {
        'application/json': {
          example: {
            statusCode: 403,
            message:
              'There is a problem with your login please contact your administrator',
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
  );
