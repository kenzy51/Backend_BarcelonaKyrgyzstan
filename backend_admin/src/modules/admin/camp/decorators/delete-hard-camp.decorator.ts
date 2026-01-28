import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { DeleteCampInterceptor } from '@modules/admin/camp/interceptors';
export const ApiDeleteHardCampDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(DeleteCampInterceptor),
    ApiOperation({
      summary: 'Delete camp (Hard)',
    }),
    ApiOkResponse({
      description: 'Returns the delete message',
      content: {
        'application/json': {
          example: { message: 'Camp Deleted Successfully.' },
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
