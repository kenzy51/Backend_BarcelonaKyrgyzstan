import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_JALGROUP_APPLICATIONS } from '@shared/utils';
import { JalgroupApplicationsInterceptor } from '@src/modules/admin/jalgroup-application/interceptors';
export const ApiGetJalgroupApplicationsIdDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(JalgroupApplicationsInterceptor),
    ApiOperation({
      summary: 'Find the jalgroup applications by Id',
    }),
    ApiOkResponse({
      description: 'Returns the jalgroup applications',
      content: {
        'application/json': {
          example: EXAMPLE_JALGROUP_APPLICATIONS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
