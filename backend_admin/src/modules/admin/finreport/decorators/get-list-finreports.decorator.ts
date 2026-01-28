import { ApiOkResponse, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_FINREPORTS } from '@shared/utils';
export const ApiGetListFinreportsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiQuery({ name: 'skip', type: Number, required: false }),
    ApiQuery({ name: 'limit', type: Number, required: false }),
    ApiQuery({ name: 'year', type: Number, required: false }),
    ApiQuery({ name: 'finreport_type', type: String, required: false }),
    ApiQuery({ name: 'quarter_type', type: String, required: false }),
    ApiQuery({ name: 'title', type: String, required: false }),
    ApiOperation({
      summary: 'Find list of finreports',
    }),
    ApiOkResponse({
      description: 'Returns the finreports',
      content: {
        'application/json': {
          example: [EXAMPLE_FINREPORTS],
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
