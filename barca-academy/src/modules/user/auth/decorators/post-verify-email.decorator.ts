import {
  ApiBadRequestResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { VALIDATION_ERROR_EXAMPLE } from '@shared/utils';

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
              code: 'USER_NOT_FOUND',
            },
            statusCode: 404,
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
              code: 'WRONG_CODE',
              method: 'verify-email',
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
          example: VALIDATION_ERROR_EXAMPLE,
        },
      },
    }),
    ApiOkResponse({
      description: 'Returned when the email was successfully verified.',
      content: {
        'application/json': {
          example: 'Your email successfully verified',
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
