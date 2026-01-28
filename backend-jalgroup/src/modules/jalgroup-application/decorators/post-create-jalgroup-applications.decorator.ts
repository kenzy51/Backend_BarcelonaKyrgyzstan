import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_JALGROUP_APPLICATIONS } from '@shared/utils';
import { CreateJalgroupApplicationsInterceptor } from '@modules/jalgroup-application/interceptors';
export const ApiPostCreateJalgroupApplicationsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(CreateJalgroupApplicationsInterceptor),
    ApiOperation({ summary: 'Create JalgroupApplications' }),
    ApiOkResponse({
      description: 'Returns the jalgroup application',
      content: {
        'application/json': {
          example: EXAMPLE_JALGROUP_APPLICATIONS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
