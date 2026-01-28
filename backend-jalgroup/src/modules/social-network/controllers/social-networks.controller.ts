import { Controller, Get, Query } from '@nestjs/common';
import {
  ApiSocialNetworks,
  ApiGetListSocialNetworksDecorator,
} from '@modules/social-network/decorators';
import { SocialNetworksService } from '@modules/social-network/services';
import {
  ListSocialNetworksResponseDto,
  SocialNetworksQuery,
} from '@modules/social-network/dto/social-network.dto';

@Controller('/social-networks')
@ApiSocialNetworks()
export class SocialNetworksController {
  constructor(private readonly _socialNetworkService: SocialNetworksService) {}
  @ApiGetListSocialNetworksDecorator()
  @Get()
  async listSocialNetworks(
    @Query() query: SocialNetworksQuery,
  ): Promise<ListSocialNetworksResponseDto> {
    return this._socialNetworkService.listSocialNetworks(
      query.skip,
      query.limit,
      query.social_network_type,
      query.type,
    );
  }
}
