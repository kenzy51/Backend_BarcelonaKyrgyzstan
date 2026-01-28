import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_VACANCIES } from '@shared/utils';
import { VacanciesInterceptor } from '@src/modules/admin/vacancy/interceptors';
export const ApiGetVacancyIdDecorator = (): ReturnType<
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
          example: EXAMPLE_VACANCIES,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
