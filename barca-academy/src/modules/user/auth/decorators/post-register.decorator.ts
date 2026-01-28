import {
  ApiBadRequestResponse,
  ApiInternalServerErrorResponse,
  ApiOkResponse,
  ApiOperation,
  ApiResponse,
} from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { VALIDATION_ERROR_EXAMPLE } from '@shared/utils';

export const ApiPostRegister = (): ReturnType<typeof applyDecorators> =>
  applyDecorators(
    ApiOperation({
      summary: 'Register a new user and send a verification code',
    }),
    ApiResponse({
      description:
        'Returned when the user is already registered and has completed all required steps.',
      status: 409,
      content: {
        'application/json': {
          example: {
            error: {
              code: 'REGISTER_USER_ALREADY_EXISTS',
            },
            statusCode: 409,
          },
        },
      },
    }),
    ApiInternalServerErrorResponse({
      description:
        'Returned when the transaction has failed. Includes the error object.',
    }),
    ApiOkResponse({
      description:
        'Returned when the user was registered successfully or if there is a user with that email that has not completed registration.',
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
    ApiBadRequestResponse({
      description: 'Returned when the e-mail has failed validation',
      content: {
        'application/json': {
          example: VALIDATION_ERROR_EXAMPLE,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
