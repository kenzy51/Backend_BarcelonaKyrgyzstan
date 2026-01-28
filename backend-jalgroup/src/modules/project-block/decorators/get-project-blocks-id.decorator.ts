import { ApiOkResponse, ApiOperation, ApiParam } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_PROJECT_BLOCKS } from '@shared/utils';
import { ProjectBlockInterceptor } from '@src/modules/project-block/interceptors';
export const ApiGetProjectBlocksIdDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(ProjectBlockInterceptor),
    ApiOperation({
      summary: 'Find the project blocks by Id',
    }),
    ApiParam({ name: 'id', type: Number }),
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
