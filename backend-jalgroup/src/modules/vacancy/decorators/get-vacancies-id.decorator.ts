import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_HOTELS } from '@shared/utils';
import { VacanciesInterceptor } from '@src/modules/vacancy/interceptors';
export const ApiGetVacanciesIdDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(VacanciesInterceptor),
    ApiOperation({
      summary: 'Find the vacancies by Id',
    }),
    ApiOkResponse({
      description: 'Returns the vacancies',
      content: {
        'application/json': {
          example: EXAMPLE_HOTELS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
