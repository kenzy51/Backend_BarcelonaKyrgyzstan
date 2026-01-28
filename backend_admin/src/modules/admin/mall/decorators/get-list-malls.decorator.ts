import { ApiOkResponse, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_MALLS } from '@shared/utils';
export const ApiGetListMallsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiQuery({ name: 'skip', type: Number, required: false }),
    ApiQuery({ name: 'limit', type: Number, required: false }),
    ApiQuery({ name: 'mall_type', type: String, required: false }),
    ApiOperation({
      summary: 'Find list of malls',
    }),
    ApiOkResponse({
      description: 'Returns the malls',
      content: {
        'application/json': {
          example: [EXAMPLE_MALLS],
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
