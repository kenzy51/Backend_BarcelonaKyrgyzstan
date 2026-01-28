import { applyDecorators } from '@nestjs/common';
import { ApiTags, ApiInternalServerErrorResponse } from '@nestjs/swagger';

export const ApiTheProject = (): ReturnType<typeof applyDecorators> =>
  applyDecorators(
    ApiTags('The Project'),
    ApiInternalServerErrorResponse({
      description:
        'Returns when there is an internal server error. Also returns the error object.',
    }),
  );
