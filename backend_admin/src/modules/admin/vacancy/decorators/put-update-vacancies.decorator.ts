import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_VACANCIES } from '@shared/utils';
import { UpdateVacanciesInterceptor } from '@src/modules/admin/vacancy/interceptors';
export const ApiPutUpdateVacanciesDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(UpdateVacanciesInterceptor),
    ApiOperation({ summary: 'Update Vacancies' }),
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
