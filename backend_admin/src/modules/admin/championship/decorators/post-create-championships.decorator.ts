import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_CHAMPIONSHIPS } from '@shared/utils';
import { CreateChampionshipsInterceptor } from '@modules/admin/championship/interceptors';
export const ApiPostCreateChampionshipsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(CreateChampionshipsInterceptor),
    ApiOperation({ summary: 'Create Championships' }),
    ApiOkResponse({
      description: 'Returns the championship',
      content: {
        'application/json': {
          example: EXAMPLE_CHAMPIONSHIPS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
