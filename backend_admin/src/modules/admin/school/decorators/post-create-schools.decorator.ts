import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_SCHOOLS } from '@shared/utils';
import { CreateSchoolsInterceptor } from '@modules/admin/school/interceptors';
export const ApiPostCreateSchoolsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(CreateSchoolsInterceptor),
    ApiOperation({ summary: 'Create Schools' }),
    ApiOkResponse({
      description: 'Returns the school',
      content: {
        'application/json': {
          example: EXAMPLE_SCHOOLS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
