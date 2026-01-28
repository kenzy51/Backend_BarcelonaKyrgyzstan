import {
  ApiBearerAuth,
  ApiInternalServerErrorResponse,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { applyDecorators, UseGuards } from '@nestjs/common';
import { JwtAuthGuardRedis } from '@modules/auth/guards';

export const ApiOrders = (): ReturnType<typeof applyDecorators> =>
  applyDecorators(
    ApiTags('Orders'),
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
    UseGuards(JwtAuthGuardRedis),
  );
