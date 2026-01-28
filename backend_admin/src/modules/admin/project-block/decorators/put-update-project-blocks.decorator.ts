import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_PROJECT_BLOCKS } from '@shared/utils';
import { UpdateProjectBlocksInterceptor } from '@src/modules/admin/project-block/interceptors';
export const ApiPutUpdateProjectBlocksDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(UpdateProjectBlocksInterceptor),
    ApiOperation({ summary: 'Update Project Blocks' }),
    ApiOkResponse({
      description: 'Returns the project blocks',
      content: {
        'application/json': {
          example: EXAMPLE_PROJECT_BLOCKS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
