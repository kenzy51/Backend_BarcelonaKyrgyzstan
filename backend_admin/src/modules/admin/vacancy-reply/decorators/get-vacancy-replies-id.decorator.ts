import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_VACANCY_REPLIES } from '@shared/utils';
import { VacancyRepliesInterceptor } from '@src/modules/admin/vacancy-reply/interceptors';
export const ApiGetVacancyRepliesIdDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(VacancyRepliesInterceptor),
    ApiOperation({
      summary: 'Find the vacancy replies by Id',
    }),
    ApiOkResponse({
      description: 'Returns the vacancy replies',
      content: {
        'application/json': {
          example: EXAMPLE_VACANCY_REPLIES,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
