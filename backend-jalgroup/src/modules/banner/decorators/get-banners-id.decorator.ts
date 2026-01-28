import { ApiOkResponse, ApiOperation, ApiParam } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_BANNERS } from '@shared/utils';
import { BannersInterceptor } from '@src/modules/banner/interceptors';
export const ApiGetBannersIdDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(BannersInterceptor),
    ApiParam({ name: 'id', type: Number, required: true }),
    ApiOperation({
      summary: 'Find the banners by Id',
    }),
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
