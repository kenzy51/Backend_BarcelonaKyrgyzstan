import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_VACANCIES } from '@shared/utils';
import { CreateVacanciesInterceptor } from '@modules/admin/vacancy/interceptors';
export const ApiPostCreateVacanciesDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(CreateVacanciesInterceptor),
    ApiOperation({ summary: 'Create Vacancies' }),
    ApiOkResponse({
      description: 'Returns the vacancy',
      content: {
        'application/json': {
          example: EXAMPLE_VACANCIES,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
