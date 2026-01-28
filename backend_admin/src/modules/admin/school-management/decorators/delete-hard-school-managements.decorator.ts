import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { DeleteSchoolManagementsInterceptor } from '@src/modules/admin/school-management/interceptors';
export const ApiDeleteHardSchoolManagementsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(DeleteSchoolManagementsInterceptor),
    ApiOperation({
      summary: 'Delete news (Hard)',
    }),
    ApiOkResponse({
      description: 'Returns the delete message',
      content: {
        'application/json': {
          example: { message: 'School Managements Deleted Successfully.' },
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
