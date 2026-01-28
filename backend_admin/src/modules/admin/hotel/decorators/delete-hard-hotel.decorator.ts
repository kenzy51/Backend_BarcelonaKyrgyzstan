import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { DeleteHotelInterceptor } from '@src/modules/admin/hotel/interceptors';
export const ApiDeleteHardHotelDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(DeleteHotelInterceptor),
    ApiOperation({
      summary: 'Delete hotel (Hard)',
    }),
    ApiOkResponse({
      description: 'Returns the delete message',
      content: {
        'application/json': {
          example: { message: 'Hotel Deleted Successfully.' },
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
