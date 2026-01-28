import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_INFO_PAGES } from '@shared/utils';
import { InfoPagesInterceptor } from '@src/modules/admin/info-page/interceptors';
export const ApiGetInfoPageIdDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(InfoPagesInterceptor),
    ApiOperation({
      summary: 'Find the info pages by Id',
    }),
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
