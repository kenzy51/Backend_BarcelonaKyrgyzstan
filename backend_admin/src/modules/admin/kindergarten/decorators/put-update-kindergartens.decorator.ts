import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_KINDERGARTENS } from '@shared/utils';
import { UpdateKindergartensInterceptor } from '@src/modules/admin/kindergarten/interceptors';
export const ApiPutUpdateKindergartensDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(UpdateKindergartensInterceptor),
    ApiOperation({ summary: 'Update Kindergartens' }),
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
