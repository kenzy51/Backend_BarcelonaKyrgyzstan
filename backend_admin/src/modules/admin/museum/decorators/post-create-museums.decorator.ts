import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_MUSEUMS } from '@shared/utils';
import { CreateMuseumsInterceptor } from '@modules/admin/museum/interceptors';
export const ApiPostCreateMuseumsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(CreateMuseumsInterceptor),
    ApiOperation({ summary: 'Create Museums' }),
    ApiOkResponse({
      description: 'Returns the museum',
      content: {
        'application/json': {
          example: EXAMPLE_MUSEUMS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
