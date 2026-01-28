import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { DeleteKindergartenInterceptor } from '@src/modules/admin/kindergarten/interceptors';
export const ApiDeleteHardKindergartenDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(DeleteKindergartenInterceptor),
    ApiOperation({
      summary: 'Delete kindergarten (Hard)',
    }),
    ApiOkResponse({
      description: 'Returns the delete message',
      content: {
        'application/json': {
          example: { message: 'Kindergarten Deleted Successfully.' },
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
