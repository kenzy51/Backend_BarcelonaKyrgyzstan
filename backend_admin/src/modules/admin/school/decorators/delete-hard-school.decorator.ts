import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { DeleteSchoolInterceptor } from '@src/modules/admin/school/interceptors';
export const ApiDeleteHardSchoolDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(DeleteSchoolInterceptor),
    ApiOperation({
      summary: 'Delete school (Hard)',
    }),
    ApiOkResponse({
      description: 'Returns the delete message',
      content: {
        'application/json': {
          example: { message: 'School Deleted Successfully.' },
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
