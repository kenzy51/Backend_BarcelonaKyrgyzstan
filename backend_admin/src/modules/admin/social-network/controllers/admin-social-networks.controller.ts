import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
  Query,
} from '@nestjs/common';
import {
  ApiAdminSocialNetworks,
  ApiDeleteHardSocialNetworksDecorator,
  ApiGetListSocialNetworksDecorator,
  ApiGetSocialNetworkIdDecorator,
  ApiPostCreateSocialNetworksDecorator,
  ApiPutUpdateSocialNetworksDecorator,
} from '@modules/admin/social-network/decorators';
import { AdminSocialNetworksService } from '@modules/admin/social-network/services';
import {
  CreateSocialNetworksDto,
  ListSocialNetworksResponseDto,
  SocialNetworksQuery,
  UpdateSocialNetworksDto,
} from '@modules/admin/social-network/dto';
import { SocialNetworkEntity } from '@src/entities';

@Controller('admin/social-networks')
@ApiAdminSocialNetworks()
export class AdminSocialNetworksController {
  constructor(
    private readonly _socialNetworkService: AdminSocialNetworksService,
  ) {}

  @ApiPostCreateSocialNetworksDecorator()
  @Post()
  async createSocialNetworks(
    @Body() createSocialNetworksDto: CreateSocialNetworksDto,
  ): Promise<SocialNetworkEntity> {
    return this._socialNetworkService.createSocialNetworks(
      createSocialNetworksDto,
    );
  }

  @ApiPutUpdateSocialNetworksDecorator()
  @Put(':id')
  async updateSocialNetworks(
    @Body() updateSocialNetworksDto: UpdateSocialNetworksDto,
    @Param('id') id: number,
  ): Promise<SocialNetworkEntity> {
    return this._socialNetworkService.updateSocialNetworks(
      updateSocialNetworksDto,
      id,
    );
  }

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

  @ApiGetSocialNetworkIdDecorator()
  @Get(':id')
  async findProjectsById(): Promise<void> {}

  @ApiDeleteHardSocialNetworksDecorator()
  @Delete('/delete/:id')
  async hardDeleteSocialNetworks(@Param('id') id: number): Promise<void> {
    return this._socialNetworkService.hardDeleteSocialNetworks(id);
  }
}
