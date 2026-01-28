import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_SCHOOL_MANAGEMENTS } from '@shared/utils';
import { StatusSchoolManagementsInterceptor } from '@src/modules/admin/school-management/interceptors';
export const ApiPatchArchiveSchoolManagementsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(StatusSchoolManagementsInterceptor),
    ApiOperation({
      summary: 'Archive school managements',
    }),
    ApiOkResponse({
      description: 'Returns the updated school managements',
      content: {
        'application/json': {
          example: [EXAMPLE_SCHOOL_MANAGEMENTS],
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
