import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { DeleteClinicInterceptor } from '@src/modules/admin/clinic/interceptors';
export const ApiDeleteHardClinicDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(DeleteClinicInterceptor),
    ApiOperation({
      summary: 'Delete clinic (Hard)',
    }),
    ApiOkResponse({
      description: 'Returns the delete message',
      content: {
        'application/json': {
          example: { message: 'Clinic Deleted Successfully.' },
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
