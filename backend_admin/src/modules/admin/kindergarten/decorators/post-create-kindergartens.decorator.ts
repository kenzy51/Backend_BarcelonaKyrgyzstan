import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_KINDERGARTENS } from '@shared/utils';
import { CreateKindergartensInterceptor } from '@modules/admin/kindergarten/interceptors';
export const ApiPostCreateKindergartensDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(CreateKindergartensInterceptor),
    ApiOperation({ summary: 'Create Kindergartens' }),
    ApiOkResponse({
      description: 'Returns the kindergarten',
      content: {
        'application/json': {
          example: EXAMPLE_KINDERGARTENS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
