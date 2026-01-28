import {
  ApiBearerAuth,
  ApiConflictResponse,
  ApiInternalServerErrorResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
} from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuardRedis } from '@modules/auth/guards';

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
            message: 'Admin not found.',
            error: 'Not Found',
          },
        },
      },
    }),
    ApiConflictResponse({
      description:
        'Returned when the admin is already registered and has completed all required steps.',
      status: 409,
      content: {
        'application/json': {
          example: {
            statusCode: 409,
            message: 'Admin with this username has already been registered.',
            error: 'Conflict',
          },
        },
      },
    }),
    ApiOkResponse({
      description: 'Returned when the admin was registered successfully.',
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
    HttpCode(HttpStatus.OK),
    ApiBearerAuth(),
    UseGuards(JwtAuthGuardRedis),
  );
