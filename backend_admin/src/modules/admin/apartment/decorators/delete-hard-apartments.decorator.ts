import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { DeleteApartmentsInterceptor } from '@src/modules/admin/apartment/interceptors';
export const ApiDeleteHardApartmentsDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(DeleteApartmentsInterceptor),
    ApiOperation({
      summary: 'Delete Apartment (Hard)',
    }),
    ApiOkResponse({
      description: 'Returns the delete message',
      content: {
        'application/json': {
          example: { message: 'Apartments Deleted Successfully.' },
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
