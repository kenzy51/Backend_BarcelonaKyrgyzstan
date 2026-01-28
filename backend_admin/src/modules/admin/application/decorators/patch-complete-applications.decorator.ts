import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_APPLICATIONS } from '@shared/utils';
import { StatusApplicationsInterceptor } from '@src/modules/admin/application/interceptors';
export const ApiPatchCompleteApplicationsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(StatusApplicationsInterceptor),
    ApiOperation({
      summary: 'Archive applications',
    }),
    ApiOkResponse({
      description: 'Returns the updated applications',
      content: {
        'application/json': {
          example: [EXAMPLE_APPLICATIONS],
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
