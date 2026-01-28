import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_SCHOOLS } from '@shared/utils';
import { SchoolsInterceptor } from '@src/modules/admin/school/interceptors';
export const ApiGetSchoolIdDecorator = (): ReturnType<typeof applyDecorators> =>
  applyDecorators(
    UseInterceptors(SchoolsInterceptor),
    ApiOperation({
      summary: 'Find the schools by Id',
    }),
    ApiOkResponse({
      description: 'Returns the schools',
      content: {
        'application/json': {
          example: EXAMPLE_SCHOOLS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
