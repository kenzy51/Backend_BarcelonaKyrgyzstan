import { ApiOkResponse, ApiOperation, ApiQuery } from '@nestjs/swagger';
import { applyDecorators, HttpCode, HttpStatus } from '@nestjs/common';
import { EXAMPLE_SOCIAL_NETWORKS } from '@shared/utils';
export const ApiGetListSocialNetworksDecorator = (): ReturnType<
  typeof applyDecorators
> =>
  applyDecorators(
    ApiQuery({ name: 'skip', type: Number, required: false }),
    ApiQuery({ name: 'limit', type: Number, required: false }),
    ApiQuery({ name: 'social_network_type', type: String, required: false }),
    ApiQuery({ name: 'type', type: String, required: false }),
    ApiOperation({
      summary: 'Find list of social networks',
    }),
    ApiOkResponse({
      description: 'Returns the social networks',
      content: {
        'application/json': {
          example: [EXAMPLE_SOCIAL_NETWORKS],
        },
      },
    }),
    HttpCode(HttpStatus.OK),
  );
