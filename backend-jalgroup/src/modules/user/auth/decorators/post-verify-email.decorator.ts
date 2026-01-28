import {
  ApiBadRequestResponse,
  ApiConflictResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import {
  EMAIL_EMPTY_ERROR,
  EMAIL_WRONG_ERROR,
  validationError,
} from '@shared/utils';

export const ApiPostVerifyEmail = (): ReturnType<typeof applyDecorators> =>
  applyDecorators(
    ApiOperation({
      summary: 'Verify an email',
    }),
    ApiNotFoundResponse({
      description:
        "Returned when the user with the specified email wasn't found.",
      content: {
        'application/json': {
          example: {
            error: {
              message: 'User not found',
              success: false,
            },
            statusCode: 404,
          },
        },
      },
    }),
    ApiConflictResponse({
      description: 'Returned if еhу email has already been verified.',
      content: {
        'application/json': {
          example: {
            error: {
              message: 'This email has already been verified',
              success: false,
            },
            statusCode: 409,
          },
        },
      },
    }),
    ApiUnauthorizedResponse({
      description: 'Returned when the entered verification code is wrong.',
      content: {
        'application/json': {
          example: {
            error: {
              message: 'Incorrect verification code',
              success: false,
            },
            statusCode: 401,
          },
        },
      },
    }),
    ApiBadRequestResponse({
      description: 'Returned when the e-mail has failed validation',
      content: {
        'application/json': {
          example: validationError(EMAIL_WRONG_ERROR, EMAIL_EMPTY_ERROR),
        },
      },
    }),
    ApiOkResponse({
      description: 'Returned when the email was successfully verified.',
      content: {
        'application/json': {
          example: {
            message: 'Your email successfully verified',
            success: true,
          },
        },
        cookies: {
          example: {
            VUCID: 'sadsdas-sadasdsd-asdasd',
          },
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
