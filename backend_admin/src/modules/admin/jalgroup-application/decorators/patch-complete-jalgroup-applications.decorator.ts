import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_JALGROUP_APPLICATIONS } from '@shared/utils';
import { StatusJalgroupApplicationsInterceptor } from '@src/modules/admin/jalgroup-application/interceptors';
export const ApiPatchCompleteJalgroupApplicationsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(StatusJalgroupApplicationsInterceptor),
    ApiOperation({
      summary: 'Archive jalgroup applications',
    }),
    ApiOkResponse({
      description: 'Returns the updated jalgroup applications',
      content: {
        'application/json': {
          example: [EXAMPLE_JALGROUP_APPLICATIONS],
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
