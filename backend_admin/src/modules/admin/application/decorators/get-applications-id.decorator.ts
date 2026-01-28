import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_APPLICATIONS } from '@shared/utils';
import { ApplicationsInterceptor } from '@src/modules/admin/application/interceptors';
export const ApiGetApplicationsIdDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(ApplicationsInterceptor),
    ApiOperation({
      summary: 'Find the applications by Id',
    }),
    ApiOkResponse({
      description: 'Returns the applications',
      content: {
        'application/json': {
          example: EXAMPLE_APPLICATIONS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
