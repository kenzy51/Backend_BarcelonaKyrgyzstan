import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_SCHOOL_MANAGEMENTS } from '@shared/utils';
import { UpdateSchoolManagementsInterceptor } from '@src/modules/admin/school-management/interceptors';
export const ApiPutUpdateSchoolManagementsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(UpdateSchoolManagementsInterceptor),
    ApiOperation({ summary: 'Update School Managements' }),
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
