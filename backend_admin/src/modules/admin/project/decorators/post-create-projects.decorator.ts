import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_PROJECTS } from '@shared/utils';
import { CreateProjectsInterceptor } from '@src/modules/admin/project/interceptors';
export const ApiPostCreateProjectsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(CreateProjectsInterceptor),
    ApiOperation({ summary: 'Create Projects' }),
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
