import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_CHAMPIONSHIPS } from '@shared/utils';
import { ChampionshipsInterceptor } from '@src/modules/admin/championship/interceptors';
export const ApiGetChampionshipIdDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(ChampionshipsInterceptor),
    ApiOperation({
      summary: 'Find the championships by Id',
    }),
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
