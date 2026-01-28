import { ApiOkResponse, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_INFO_PAGES } from '@shared/utils';
export const ApiGetListInfoPagesDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiQuery({ name: 'skip', type: Number, required: false }),
    ApiQuery({ name: 'limit', type: Number, required: false }),
    ApiQuery({ name: 'info_page_type', type: String, required: false }),
    ApiQuery({ name: 'title', type: String, required: false }),
    ApiOperation({
      summary: 'Find list of info pages',
    }),
    ApiOkResponse({
      description: 'Returns the info pages',
      content: {
        'application/json': {
          example: [EXAMPLE_INFO_PAGES],
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
