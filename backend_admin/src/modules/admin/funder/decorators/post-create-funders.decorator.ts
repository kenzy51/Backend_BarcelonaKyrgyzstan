import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_FUNDERS } from '@shared/utils';
export const ApiPostCreateFundersDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiOperation({ summary: 'Create Funders' }),
    ApiOkResponse({
      description: 'Returns the funders',
      content: {
        'application/json': {
          example: EXAMPLE_FUNDERS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
