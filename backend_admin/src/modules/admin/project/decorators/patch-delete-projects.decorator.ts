import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_PROJECTS } from '@shared/utils';
import { StatusProjectsInterceptor } from '@src/modules/admin/project/interceptors';
export const ApiDeleteProjectsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(StatusProjectsInterceptor),
    ApiOperation({
      summary: 'Delete projects (Soft)',
    }),
    ApiOkResponse({
      description: 'Returns the updated projects',
      content: {
        'application/json': {
          example: [EXAMPLE_PROJECTS],
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
