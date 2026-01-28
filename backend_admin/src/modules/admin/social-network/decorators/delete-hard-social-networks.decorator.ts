import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { DeleteSocialNetworksInterceptor } from '@src/modules/admin/social-network/interceptors';
export const ApiDeleteHardSocialNetworksDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(DeleteSocialNetworksInterceptor),
    ApiOperation({
      summary: 'Delete Social Network (Hard)',
    }),
    ApiOkResponse({
      description: 'Returns the delete message',
      content: {
        'application/json': {
          example: { message: 'Social Networks Deleted Successfully.' },
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
