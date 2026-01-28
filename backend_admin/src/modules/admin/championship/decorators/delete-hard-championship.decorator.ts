import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { DeleteChampionshipInterceptor } from '@src/modules/admin/championship/interceptors';
export const ApiDeleteHardChampionshipDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(DeleteChampionshipInterceptor),
    ApiOperation({
      summary: 'Delete championship (Hard)',
    }),
    ApiOkResponse({
      description: 'Returns the delete message',
      content: {
        'application/json': {
          example: { message: 'Championship Deleted Successfully.' },
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
