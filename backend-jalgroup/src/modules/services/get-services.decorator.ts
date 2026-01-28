import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_SERVICES } from '@shared/utils';
export const ApiGetServicesDecorator = (): ReturnType<typeof applyDecorators> =>
  applyDecorators(
    ApiOperation({
      summary: 'Find the services',
    }),
    ApiOkResponse({
      description: 'Returns the services',
      content: {
        'application/json': {
          example: EXAMPLE_SERVICES,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
