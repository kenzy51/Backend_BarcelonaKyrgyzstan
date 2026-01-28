import { ApiInternalServerErrorResponse, ApiTags } from '@nestjs/swagger';
import { applyDecorators } from '@nestjs/common';

export const ApiProjectBlocks = (): ReturnType<typeof applyDecorators> =>
  applyDecorators(
    ApiTags('Project Blocks'),
    ApiInternalServerErrorResponse({
      description:
        'Returns when there is an internal server error. Also returns the error object.',
    }),
  );
