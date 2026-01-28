import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_BANNERS } from '@shared/utils';
import { UpdateBannersInterceptor } from '@src/modules/admin/banner/interceptors';
export const ApiPutUpdateBannersDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(UpdateBannersInterceptor),
    ApiOperation({ summary: 'Update Banners' }),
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
