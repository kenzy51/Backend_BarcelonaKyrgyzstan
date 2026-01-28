import { ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  applyDecorators,
  HttpCode,
  HttpStatus,
  UseInterceptors,
} from '@nestjs/common';
import { EXAMPLE_SOCIAL_NETWORKS } from '@shared/utils';
import { CreateSocialNetworksInterceptor } from '@modules/admin/social-network/interceptors';
export const ApiPostCreateSocialNetworksDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    UseInterceptors(CreateSocialNetworksInterceptor),
    ApiOperation({ summary: 'Create SocialNetworks' }),
    ApiOkResponse({
      description: 'Returns the social network',
      content: {
        'application/json': {
          example: EXAMPLE_SOCIAL_NETWORKS,
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
