import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_MALLS } from '@shared/utils';
import { MallsInterceptor } from '@src/modules/admin/mall/interceptors';
export const ApiGetMallIdDecorator = (): ReturnType<typeof applyDecorators> =>
  applyDecorators(
    UseInterceptors(MallsInterceptor),
    ApiOperation({
      summary: 'Find the malls by Id',
    }),
    ApiOkResponse({
      description: 'Returns the malls',
      content: {
        'application/json': {
          example: EXAMPLE_MALLS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
