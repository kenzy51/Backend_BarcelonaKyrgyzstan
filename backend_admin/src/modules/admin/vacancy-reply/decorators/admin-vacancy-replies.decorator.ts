import {
  ApiBearerAuth,
  ApiInternalServerErrorResponse,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { applyDecorators, UseGuards } from '@nestjs/common';
import { JwtAuthExperienceOrJalgroupGuardRedis } from '@modules/auth/guards';

export const ApiAdminVacancyReplies = (): ReturnType<typeof applyDecorators> =>
  applyDecorators(
    ApiTags('Admin Vacancy Replies'),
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
    UseGuards(JwtAuthExperienceOrJalgroupGuardRedis),
  );
