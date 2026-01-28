import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_KINDERGARTENS } from '@shared/utils';
import { KindergartensInterceptor } from '@src/modules/admin/kindergarten/interceptors';
export const ApiGetKindergartenIdDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(KindergartensInterceptor),
    ApiOperation({
      summary: 'Find the kindergartens by Id',
    }),
    ApiOkResponse({
      description: 'Returns the kindergartens',
      content: {
        'application/json': {
          example: EXAMPLE_KINDERGARTENS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
