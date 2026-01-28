import { ApiOkResponse, ApiOperation, ApiParam } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_PROJECTS } from '@shared/utils';
import { ProjectsInterceptor } from '@src/modules/admin/project/interceptors';
export const ApiGetProjectsIdDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(ProjectsInterceptor),
    ApiOperation({
      summary: 'Find the projects by Id',
    }),
    ApiParam({ name: 'id' }),
    ApiOkResponse({
      description: 'Returns the projects',
      content: {
        'application/json': {
          example: EXAMPLE_PROJECTS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
