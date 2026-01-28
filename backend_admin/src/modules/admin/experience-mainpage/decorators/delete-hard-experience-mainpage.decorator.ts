import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { DeleteExperienceMainpageInterceptor } from '@src/modules/admin/experience-mainpage/interceptors';
export const ApiDeleteHardExperienceMainpageDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(DeleteExperienceMainpageInterceptor),
    ApiOperation({
      summary: 'Delete experience mainpage (Hard)',
    }),
    ApiOkResponse({
      description: 'Returns the delete message',
      content: {
        'application/json': {
          example: { message: 'Experience Mainpage Deleted Successfully.' },
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
