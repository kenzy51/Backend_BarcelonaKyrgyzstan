import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { DeleteVacancyRepliesInterceptor } from '@src/modules/admin/vacancy-reply/interceptors';
export const ApiDeleteHardVacancyRepliesDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(DeleteVacancyRepliesInterceptor),
    ApiOperation({
      summary: 'Delete news (Hard)',
    }),
    ApiOkResponse({
      description: 'Returns the delete message',
      content: {
        'application/json': {
          example: { message: 'VacancyReplies Deleted Successfully.' },
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
