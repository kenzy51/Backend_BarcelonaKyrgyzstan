import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_PROJECT_BLOCKS } from '@shared/utils';
import { CreateProjectBlocksInterceptor } from '@modules/admin/project-block/interceptors';
export const ApiPostCreateProjectBlocksDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(CreateProjectBlocksInterceptor),
    ApiOperation({ summary: 'Create Project Blocks' }),
    ApiOkResponse({
      description: 'Returns the project block',
      content: {
        'application/json': {
          example: EXAMPLE_PROJECT_BLOCKS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
