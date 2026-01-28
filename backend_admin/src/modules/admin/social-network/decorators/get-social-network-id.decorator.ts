import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_SOCIAL_NETWORKS } from '@shared/utils';
import { SocialNetworksInterceptor } from '@src/modules/admin/social-network/interceptors';
export const ApiGetSocialNetworkIdDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(SocialNetworksInterceptor),
    ApiOperation({
      summary: 'Find the social networks by Id',
    }),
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
