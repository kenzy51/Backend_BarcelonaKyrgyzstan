import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_SCHOOLS } from '@shared/utils';
import { UpdateSchoolsInterceptor } from '@src/modules/admin/school/interceptors';
export const ApiPutUpdateSchoolsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(UpdateSchoolsInterceptor),
    ApiOperation({ summary: 'Update Schools' }),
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
