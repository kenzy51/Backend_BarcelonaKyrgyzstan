import { ApiInternalServerErrorResponse, ApiTags } from '@nestjs/swagger';
import { applyDecorators } from '@nestjs/common';

export const ApiContact = (): ReturnType<typeof applyDecorators> =>
  applyDecorators(
    ApiTags(' Contacts'),
    ApiInternalServerErrorResponse({
      description:
        'Returns when there is an internal server error. Also returns the error object.',
    }),
  );
