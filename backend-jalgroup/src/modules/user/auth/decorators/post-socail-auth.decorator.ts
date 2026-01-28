import { ApiInternalServerErrorResponse, ApiTags } from '@nestjs/swagger';
import { applyDecorators } from '@nestjs/common';

export const ApiSocialAuth = (): ReturnType<typeof applyDecorators> =>
  applyDecorators(
    ApiTags('Social Networks Login'),
    ApiInternalServerErrorResponse({
      description:
        'Returns when there is an internal server error. Also returns the error object.',
    }),
  );
