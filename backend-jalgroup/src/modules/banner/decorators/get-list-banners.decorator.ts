import { ApiOkResponse, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_BANNERS } from '@shared/utils';
export const ApiGetListBannersDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiQuery({ name: 'skip', type: Number, required: false }),
    ApiQuery({ name: 'limit', type: Number, required: false }),
    ApiQuery({ name: 'banner_type', type: String, required: false }),
    ApiOperation({
      summary: 'Find list of banners',
    }),
    ApiOkResponse({
      description: 'Returns the banners',
      content: {
        'application/json': {
          example: [EXAMPLE_BANNERS],
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
