import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_PROJECT_BLOCKS } from '@shared/utils';
import { ProjectBlocksInterceptor } from '@src/modules/admin/project-block/interceptors';
export const ApiGetProjectBlocksIdDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(ProjectBlocksInterceptor),
    ApiOperation({
      summary: 'Find the project block by Id',
    }),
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
