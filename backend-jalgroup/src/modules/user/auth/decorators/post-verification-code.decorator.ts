import {
  ApiBadRequestResponse,
  ApiOkResponse,
  ApiOperation,
  ApiTooManyRequestsResponse,
} from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import {
  EMAIL_EMPTY_ERROR,
  EMAIL_WRONG_ERROR,
  validationError,
} from '@shared/utils';

export const ApiPostResendVerificationCode = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiOperation({
      summary: 'Resend verification code',
    }),
    ApiBadRequestResponse({
      description: 'Returned when one of the fields has failed validation',
      content: {
        'application/json': {
          example: validationError(EMAIL_WRONG_ERROR, EMAIL_EMPTY_ERROR),
        },
      },
    }),
    ApiTooManyRequestsResponse({
      description:
        'Returned when the user is already registered and has completed all required steps.',
      content: {
        'application/json': {
          example: {
            message:
              'You will only be able to resend the verification code after 50.38',
            statusCode: 429,
          },
        },
      },
    }),
    ApiOkResponse({
      description: 'Returned when the message was successfully resent.',
      content: {
        'application/json': {
          example: {
            email: 'test@mail.com',
            nextCodeRequest: 'Current Date + 1 minutes',
          },
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
