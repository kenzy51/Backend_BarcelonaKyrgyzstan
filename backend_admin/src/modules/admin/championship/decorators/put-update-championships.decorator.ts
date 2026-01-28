import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_CHAMPIONSHIPS } from '@shared/utils';
import { UpdateChampionshipsInterceptor } from '@src/modules/admin/championship/interceptors';
export const ApiPutUpdateChampionshipsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(UpdateChampionshipsInterceptor),
    ApiOperation({ summary: 'Update Championships' }),
    ApiOkResponse({
      description: 'Returns the championships',
      content: {
        'application/json': {
          example: EXAMPLE_CHAMPIONSHIPS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
