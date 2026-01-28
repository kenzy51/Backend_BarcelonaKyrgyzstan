import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_INFO_PAGES } from '@shared/utils';
import { UpdateInfoPagesInterceptor } from '@src/modules/admin/info-page/interceptors';
export const ApiPutUpdateInfoPagesDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(UpdateInfoPagesInterceptor),
    ApiOperation({ summary: 'Update Info Pages' }),
    ApiOkResponse({
      description: 'Returns the info pages',
      content: {
        'application/json': {
          example: EXAMPLE_INFO_PAGES,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
