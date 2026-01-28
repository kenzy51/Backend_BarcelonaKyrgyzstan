import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_INFO_PAGES } from '@shared/utils';
import { CreateInfoPagesInterceptor } from '@modules/admin/info-page/interceptors';
export const ApiPostCreateInfoPagesDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(CreateInfoPagesInterceptor),
    ApiOperation({ summary: 'Create Info Pages' }),
    ApiOkResponse({
      description: 'Returns the info page',
      content: {
        'application/json': {
          example: EXAMPLE_INFO_PAGES,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
