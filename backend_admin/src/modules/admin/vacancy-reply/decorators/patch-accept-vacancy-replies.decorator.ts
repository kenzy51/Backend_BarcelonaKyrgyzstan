import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_VACANCY_REPLIES } from '@shared/utils';
import { StatusVacancyRepliesInterceptor } from '@src/modules/admin/vacancy-reply/interceptors';
export const ApiPatchAcceptVacancyRepliesDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(StatusVacancyRepliesInterceptor),
    ApiOperation({
      summary: 'Accept vacancy replies',
    }),
    ApiOkResponse({
      description: 'Returns the updated vacancy replies',
      content: {
        'application/json': {
          example: [EXAMPLE_VACANCY_REPLIES],
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
