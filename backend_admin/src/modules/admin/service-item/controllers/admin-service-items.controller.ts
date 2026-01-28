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
  ApiAdminServiceItems,
  ApiGetListServiceItemsDecorator,
  ApiGetServiceItemIdDecorator,
  ApiPostCreateServiceItemsDecorator,
  ApiPutUpdateServiceItemsDecorator,
  ApiDeleteHardServiceItemDecorator,
} from '@modules/admin/service-item/decorators';
import { AdminServiceItemsService } from '@modules/admin/service-item/services';
import {
  CreateServiceItemsDto,
  ListServiceItemsResponseDto,
  ServiceItemsQuery,
  UpdateServiceItemsDto,
} from '@modules/admin/service-item/dto/admin.service-item.dto';
import { ServiceItemEntity } from '@src/entities';

@Controller('admin/service-items')
@ApiAdminServiceItems()
export class AdminServiceItemsController {
  constructor(private readonly _serviceItemService: AdminServiceItemsService) {}

  @ApiPostCreateServiceItemsDecorator()
  @Post()
  async createServiceItems(
    @Body() createServiceItemsDto: CreateServiceItemsDto,
  ): Promise<ServiceItemEntity> {
    return this._serviceItemService.createServiceItems(createServiceItemsDto);
  }

  @ApiPutUpdateServiceItemsDecorator()
  @Put(':id')
  async updateServiceItems(
    @Body() updateServiceItemsDto: UpdateServiceItemsDto,
    @Param('id') id: number,
  ): Promise<ServiceItemEntity> {
    return this._serviceItemService.updateServiceItems(
      updateServiceItemsDto,
      id,
    );
  }

  @ApiGetListServiceItemsDecorator()
  @Get()
  async listServiceItems(
    @Query() query: ServiceItemsQuery,
  ): Promise<ListServiceItemsResponseDto> {
    return this._serviceItemService.listServiceItems(
      query.skip,
      query.limit,
      query.service_item_type,
    );
  }

  @ApiGetServiceItemIdDecorator()
  @Get(':id')
  async findProjectsById(): Promise<void> {}

  @ApiDeleteHardServiceItemDecorator()
  @Delete('/delete/:id')
  async hardDeleteServiceItem(@Param('id') id: string): Promise<void> {
    return this._serviceItemService.hardDeleteServiceItem(id);
  }
}
