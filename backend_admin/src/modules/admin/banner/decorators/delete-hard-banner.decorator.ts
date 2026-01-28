import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { DeleteBannerInterceptor } from '@src/modules/admin/banner/interceptors';
export const ApiDeleteHardBannerDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(DeleteBannerInterceptor),
    ApiOperation({
      summary: 'Delete banner (Hard)',
    }),
    ApiOkResponse({
      description: 'Returns the delete message',
      content: {
        'application/json': {
          example: { message: 'Banner Deleted Successfully.' },
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
