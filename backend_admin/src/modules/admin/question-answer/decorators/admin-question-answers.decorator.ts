import {
  ApiBearerAuth,
  ApiInternalServerErrorResponse,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { applyDecorators, UseGuards } from '@nestjs/common';
import { JwtAuthAnyRoleGuardRedis } from '@modules/auth/guards';

export const ApiAdminQuestionAnswers = (): ReturnType<typeof applyDecorators> =>
  applyDecorators(
    ApiTags('Admin question answers'),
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
    UseGuards(JwtAuthAnyRoleGuardRedis),
  );
