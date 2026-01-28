import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { CreateVacancyRepliesInterceptor } from '@modules/vacancy-reply/interceptors';
import { EXAMPLE_VACANCY_REPLIES } from '@shared/utils';

export const ApiPostCreateVacancyRepliesDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(CreateVacancyRepliesInterceptor),
    ApiOperation({ summary: 'Create VacancyReplies' }),
    ApiOkResponse({
      description: 'Returns the vacancy reply',
      content: {
        'application/json': {
          example: EXAMPLE_VACANCY_REPLIES,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
