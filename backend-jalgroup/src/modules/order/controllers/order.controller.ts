import {
  Body,
  Controller,
  Get,
  Post,
  Patch,
  Query,
  Req,
  Headers,
  Param,
} from '@nestjs/common';
import {
  ApiOrders,
  ApiGetListOrdersDecorator,
  ApiGetOrdersIdDecorator,
  ApiGetOrdersOrderNumberDecorator,
  ApiPostCreateOrdersDecorator,
  ApiRevertOrdersDecorator,
} from '@modules/order/decorators';
import { OrdersService } from '@modules/order/services';
import { ListOrdersResponseDto, OrdersQuery } from '@modules/order/dto';
import { CreateOrdersDto } from '@modules/order/dto';
import { Request } from 'express';
import { UserRequest } from '@shared/dto';
import { LanguageTypes } from '@shared/enums';

@Controller('orders')
@ApiOrders()
export class OrderController {
  constructor(private readonly _orderService: OrdersService) {}

  @ApiGetListOrdersDecorator()
  @Get()
  async listOrders(
    @Query() query: OrdersQuery,
    @Req() { user }: Request & UserRequest,
    @Headers('accept-language') lang: LanguageTypes = LanguageTypes.ru,
  ): Promise<ListOrdersResponseDto> {
    return this._orderService.listOrders(
      query.skip,
      query.limit,
      user.id,
      lang,
      query.payment_method,
      query.shipping_method,
      query.order_type,
    );
  }

  @ApiGetOrdersIdDecorator()
  @Get(':id')
  async findOrdersById(): Promise<void> {
    return;
  }

  @ApiGetOrdersOrderNumberDecorator()
  @Get('name/:order_number')
  async findOrdersByOrderName(): Promise<void> {
    return;
  }

  @Post()
  @ApiPostCreateOrdersDecorator()
  async createOrder(
    @Body() createOrdersDto: CreateOrdersDto,
    @Req() { user }: Request & UserRequest,
  ) {
    return this._orderService.createOrder(createOrdersDto, user);
  }

  @Patch(':orderId')
  @ApiRevertOrdersDecorator()
  async revertOrder(
    @Param('orderId') orderId: number,
    @Req() { user }: Request & UserRequest,
  ) {
    return this._orderService.revertOrder(orderId, user);
  }
}
