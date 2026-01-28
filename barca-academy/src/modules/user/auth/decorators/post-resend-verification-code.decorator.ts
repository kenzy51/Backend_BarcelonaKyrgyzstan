import {
  ApiBadRequestResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
} from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { VALIDATION_ERROR_EXAMPLE } from '@shared/utils';

export const ApiPostResendVerificationCode = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiOperation({
      summary: 'Resend verification code',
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
    ApiBadRequestResponse({
      description: 'Returned when one of the fields has failed validation',
      content: {
        'application/json': {
          example: VALIDATION_ERROR_EXAMPLE,
        },
      },
    }),
    ApiOkResponse({
      description: 'Returned when the message was successfully resent.',
      content: {
        'application/json': {
          example: {
            id: '123',
            email: 'test@mail.com',
            verificationCode: '123456',
          },
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
