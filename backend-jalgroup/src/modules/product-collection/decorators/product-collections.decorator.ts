import { ApiInternalServerErrorResponse, ApiTags } from '@nestjs/swagger';
import { applyDecorators } from '@nestjs/common';

export const ApiProductCollections = (): ReturnType<typeof applyDecorators> =>
  applyDecorators(
    ApiTags('Collections'),
    ApiInternalServerErrorResponse({
      description:
        'Returns when there is an internal server error. Also returns the error object.',
    }),
  );
