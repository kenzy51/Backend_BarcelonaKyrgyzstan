import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_PROJECTS } from '@shared/utils';
import { UpdateProjectsInterceptor } from '@src/modules/admin/project/interceptors';
export const ApiPutUpdateProjectsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(UpdateProjectsInterceptor),
    ApiOperation({ summary: 'Update Projects' }),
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
