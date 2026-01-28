import { ApiOkResponse, ApiOperation, ApiParam } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_BANNERS } from '@shared/utils';
import { BannersInterceptor } from '@src/modules/admin/banner/interceptors';
export const ApiGetBannerIdDecorator = (): ReturnType<typeof applyDecorators> =>
  applyDecorators(
    UseInterceptors(BannersInterceptor),
    ApiOperation({
      summary: 'Find the banners by Id',
    }),
    ApiParam({ name: 'id' }),
    ApiOkResponse({
      description: 'Returns the banners',
      content: {
        'application/json': {
          example: EXAMPLE_BANNERS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
