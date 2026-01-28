import {
  ApiBearerAuth,
  ApiInternalServerErrorResponse,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { applyDecorators, UseGuards } from '@nestjs/common';
import { JwtAuthStoreGuardRedis } from '@modules/auth/guards';

export const ApiAdminProductCollections = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiTags('Admin collections'),
    ApiUnauthorizedResponse({
      description: 'Returns when the provided access token is invalid',
      content: {
        'application/json': {
          example: {
            statusCode: 401,
            message: 'Unauthorized',
          },
        },
      },
    }),
    ApiInternalServerErrorResponse({
      description:
        'Returns when there is an internal server error. Also returns the error object.',
    }),
    ApiBearerAuth(),
    UseGuards(JwtAuthStoreGuardRedis),
  );
