import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_BANNERS } from '@shared/utils';
import { CreateBannersInterceptor } from '@modules/admin/banner/interceptors';
export const ApiPostCreateBannersDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(CreateBannersInterceptor),
    ApiOperation({ summary: 'Create Banners' }),
    ApiOkResponse({
      description: 'Returns the banner',
      content: {
        'application/json': {
          example: EXAMPLE_BANNERS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
