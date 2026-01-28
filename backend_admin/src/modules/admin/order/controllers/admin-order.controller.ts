import { Body, Controller, Get, Patch, Query } from '@nestjs/common';
import {
  ApiAdminOrders,
  ApiGetListOrdersDecorator,
  ApiGetOrdersIdDecorator,
  ApiGetOrdersOrderNumberDecorator,
  ApiPatchActiveOrdersDecorator,
  ApiPatchCancelOrdersDecorator,
  ApiPatchFinishOrdersDecorator,
} from '@modules/admin/order/decorators';
import { AdminOrdersService } from '@modules/admin/order/services';
import {
  ListOrdersResponseDto,
  OrdersQuery,
  StatusOrdersDto,
} from '@modules/admin/order/dto';
import { OrderEntity } from '@src/entities';

@Controller('admin/orders')
@ApiAdminOrders()
export class AdminOrderController {
  constructor(private readonly _orderService: AdminOrdersService) {}

  @ApiGetListOrdersDecorator()
  @Get()
  async listOrders(
    @Query() query: OrdersQuery,
  ): Promise<ListOrdersResponseDto> {
    return this._orderService.listOrders(
      query.skip,
      query.limit,
      query.status,
      query.sub_status,
      query.payment_method,
      query.shipping_method,
    );
  }

  @ApiGetOrdersIdDecorator()
  @Get(':id')
  async findOrdersById(): Promise<void> {}

  @ApiGetOrdersOrderNumberDecorator()
  @Get('name/:order_number')
  async findOrdersByOrderName(): Promise<void> {}

  @ApiPatchActiveOrdersDecorator()
  @Patch('/active')
  async activeOrders(
    @Body() activeOrdersDto: StatusOrdersDto,
  ): Promise<OrderEntity[]> {
    return this._orderService.activeOrders(activeOrdersDto);
  }

  @ApiPatchCancelOrdersDecorator()
  @Patch('/cancel')
  async cancelOrders(
    @Body() cancelOrdersDto: StatusOrdersDto,
  ): Promise<OrderEntity[]> {
    return this._orderService.cancelOrders(cancelOrdersDto);
  }

  @ApiPatchFinishOrdersDecorator()
  @Patch('/finish')
  async finishOrders(
    @Body() finishOrdersDto: StatusOrdersDto,
  ): Promise<OrderEntity[]> {
    return this._orderService.finishOrders(finishOrdersDto);
  }
}
