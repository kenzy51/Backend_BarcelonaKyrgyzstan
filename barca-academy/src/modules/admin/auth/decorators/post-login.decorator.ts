import {
  ApiBody,
  ApiOkResponse,
  ApiOperation,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';

export const ApiPostAdminLogin = (): ReturnType<typeof applyDecorators> =>
  applyDecorators(
    ApiOperation({ summary: 'Log in using username and password' }),
    ApiBody({
      required: true,
      examples: {
        test: {
          summary: 'A testing example.',
          value: {
            email: 'test@admin.com',
            password: 'IR1descence!',
          },
        },
      },
    }),
    ApiUnauthorizedResponse({
      description: 'Returned when the credentials are invalid.',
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
      description: 'Returned when the credentials are valid.',
      content: {
        'application/json': {
          example: {
            accessToken: 'nyarlathotep',
            refreshToken: 'azotharoth',
          },
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
