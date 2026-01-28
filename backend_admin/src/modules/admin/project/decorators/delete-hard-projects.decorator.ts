import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { DeleteProjectsInterceptor } from '@src/modules/admin/project/interceptors';
export const ApiDeleteHardProjectsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(DeleteProjectsInterceptor),
    ApiOperation({
      summary: 'Delete news (Hard)',
    }),
    ApiOkResponse({
      description: 'Returns the delete message',
      content: {
        'application/json': {
          example: { message: 'Projects Deleted Successfully.' },
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
