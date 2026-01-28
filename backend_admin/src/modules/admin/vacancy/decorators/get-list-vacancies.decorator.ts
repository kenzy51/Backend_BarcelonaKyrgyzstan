import { ApiOkResponse, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_VACANCIES } from '@shared/utils';
export const ApiGetListVacanciesDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiQuery({ name: 'skip', type: Number, required: false }),
    ApiQuery({ name: 'limit', type: Number, required: false }),
    ApiQuery({ name: 'vacancy_type', type: String, required: false }),
    ApiQuery({ name: 'vacancy_city', type: String, required: false }),
    ApiQuery({ name: 'experience', type: String, required: false }),
    ApiQuery({ name: 'employment', type: String, required: false }),
    ApiQuery({ name: 'work_type', type: String, required: false }),
    ApiOperation({
      summary: 'Find list of vacancies',
    }),
    ApiOkResponse({
      description: 'Returns the vacancies',
      content: {
        'application/json': {
          example: [EXAMPLE_VACANCIES],
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
