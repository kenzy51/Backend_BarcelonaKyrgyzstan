import {
  ApiInternalServerErrorResponse,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { applyDecorators } from '@nestjs/common';

export const ApiJalgroupApplications = (): ReturnType<typeof applyDecorators> =>
  applyDecorators(
    ApiTags('Jalgroup Applications'),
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
  );
