import {
  ApiBadRequestResponse,
  ApiBasicAuth,
  ApiConflictResponse,
  ApiInternalServerErrorResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
} from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import {
  EMAIL_EMPTY_ERROR,
  EMAIL_WRONG_ERROR,
  PASSWORD_EMPTY_ERROR,
  PASSWORD_WRONG_ERROR,
  validationError,
} from '@shared/utils';
import { CookieTypes } from '@shared/enums';

export const ApiPostRegister = (): ReturnType<typeof applyDecorators> =>
  applyDecorators(
    ApiOperation({
      summary: 'Register a new user with a verified e-mail account',
    }),
    ApiNotFoundResponse({
      description: '',
      content: {
        'application/json': {
          example: {
            statusCode: HttpStatus.NOT_FOUND,
            message: 'User with e-mail: test@user.com - not confirmed.',
            error: 'Not Found',
          },
        },
      },
    }),
    ApiBadRequestResponse({
      description: 'Returned when the e-mail has failed validation',
      content: {
        'application/json': {
          example: validationError(
            PASSWORD_WRONG_ERROR,
            PASSWORD_EMPTY_ERROR,
            EMAIL_WRONG_ERROR,
            EMAIL_EMPTY_ERROR,
          ),
        },
      },
    }),
    ApiConflictResponse({
      description:
        'Returned when the user is already registered and has completed all required steps.',
      status: 409,
      content: {
        'application/json': {
          example: {
            statusCode: 409,
            message: 'A user with this email has already been registered.',
            error: 'Conflict',
          },
        },
      },
    }),
    ApiOkResponse({
      description:
        'Returned when the user was registered successfully or if there is a user with that email that has not completed registration.',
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
    ApiInternalServerErrorResponse({
      description:
        'Returned when the transaction has failed. Includes the error object.',
    }),
    ApiBasicAuth(CookieTypes.sessionKey),
    HttpCode(HttpStatus.OK),
  );
