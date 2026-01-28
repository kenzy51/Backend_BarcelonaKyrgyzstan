import { ApiOkResponse, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_PROJECTS } from '@shared/utils';
import { ProjectStatuses, ProjectTypes } from '@shared/enums';
export const ApiGetListProjectsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiQuery({ name: 'skip', type: Number, required: false }),
    ApiQuery({ name: 'limit', type: Number, required: false }),
    ApiQuery({ name: 'status', enum: ProjectStatuses, required: false }),
    ApiQuery({ name: 'type', enum: ProjectTypes, required: false }),
    ApiOperation({
      summary: 'Find list of projects',
    }),
    ApiOkResponse({
      description: 'Returns the projects',
      content: {
        'application/json': {
          example: [EXAMPLE_PROJECTS],
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
