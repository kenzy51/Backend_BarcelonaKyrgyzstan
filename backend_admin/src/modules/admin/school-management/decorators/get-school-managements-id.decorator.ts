import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_SCHOOL_MANAGEMENTS } from '@shared/utils';
import { SchoolManagementsInterceptor } from '@src/modules/admin/school-management/interceptors';
export const ApiGetSchoolManagementsIdDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(SchoolManagementsInterceptor),
    ApiOperation({
      summary: 'Find the school managements by Id',
    }),
    ApiOkResponse({
      description: 'Returns the school managements',
      content: {
        'application/json': {
          example: EXAMPLE_SCHOOL_MANAGEMENTS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
