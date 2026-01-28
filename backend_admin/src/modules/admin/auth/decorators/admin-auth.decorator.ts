import { applyDecorators } from '@nestjs/common';
import { ApiInternalServerErrorResponse, ApiTags } from '@nestjs/swagger';

export const ApiAdminAuth = (): ReturnType<typeof applyDecorators> =>
  applyDecorators(
    ApiInternalServerErrorResponse({
      description:
        'Returned if there is an internal server error. Returns the error object.',
    }),
    ApiTags('User Authentication'),
  );
