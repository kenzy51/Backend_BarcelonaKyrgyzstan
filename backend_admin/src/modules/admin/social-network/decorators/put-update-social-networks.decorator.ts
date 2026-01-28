import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_SOCIAL_NETWORKS } from '@shared/utils';
import { UpdateSocialNetworksInterceptor } from '@src/modules/admin/social-network/interceptors';
export const ApiPutUpdateSocialNetworksDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(UpdateSocialNetworksInterceptor),
    ApiOperation({ summary: 'Update Social Networks' }),
    ApiOkResponse({
      description: 'Returns the social networks',
      content: {
        'application/json': {
          example: EXAMPLE_SOCIAL_NETWORKS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
