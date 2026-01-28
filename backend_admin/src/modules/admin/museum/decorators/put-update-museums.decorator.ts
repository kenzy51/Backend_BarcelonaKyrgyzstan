import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_MUSEUMS } from '@shared/utils';
import { UpdateMuseumsInterceptor } from '@src/modules/admin/museum/interceptors';
export const ApiPutUpdateMuseumsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(UpdateMuseumsInterceptor),
    ApiOperation({ summary: 'Update Museums' }),
    ApiOkResponse({
      description: 'Returns the museums',
      content: {
        'application/json': {
          example: EXAMPLE_MUSEUMS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
