import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_FUNDERS } from '@shared/utils';
import { StatusVacanciesInterceptor } from '@src/modules/admin/vacancy/interceptors';
export const ApiDeleteVacanciesDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(StatusVacanciesInterceptor),
    ApiOperation({
      summary: 'Delete vacancies (Soft)',
    }),
    ApiOkResponse({
      description: 'Returns the updated vacancies',
      content: {
        'application/json': {
          example: [EXAMPLE_FUNDERS],
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
