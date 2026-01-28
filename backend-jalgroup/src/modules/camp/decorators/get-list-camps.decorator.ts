import { ApiOkResponse, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_CAMPS } from '@shared/utils';
export const ApiGetListCampsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiQuery({ name: 'skip', type: Number, required: false }),
    ApiQuery({ name: 'limit', type: Number, required: false }),
    ApiQuery({ name: 'camp_type', type: String, required: false }),
    ApiOperation({
      summary: 'Find list of camps',
    }),
    ApiOkResponse({
      description: 'Returns the camps',
      content: {
        'application/json': {
          example: [EXAMPLE_CAMPS],
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
