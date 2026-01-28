import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { DeleteProjectBlocksInterceptor } from '@src/modules/admin/project-block/interceptors';
export const ApiDeleteHardProjectBlocksDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(DeleteProjectBlocksInterceptor),
    ApiOperation({
      summary: 'Delete Project Block (Hard)',
    }),
    ApiOkResponse({
      description: 'Returns the delete message',
      content: {
        'application/json': {
          example: { message: 'Project Blocks Deleted Successfully.' },
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
