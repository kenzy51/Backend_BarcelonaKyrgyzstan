import { AdminOrdersRepository } from '@modules/admin/order/repositories';
import { Injectable } from '@nestjs/common';
import { ListOrdersResponseDto } from '@modules/admin/order/dto';
import {
  OrdersStatuses,
  OrdersSubStatuses,
  PaymentMethods,
  ShippingMethods,
} from '@shared/enums';
import { StatusOrdersDto } from '@modules/admin/order/dto';
import { OrderEntity } from '@src/entities';

@Injectable()
export class AdminOrdersService {
  constructor(private readonly _adminOrdersRepository: AdminOrdersRepository) {}

  async listOrders(
    skip: number = 0,
    take: number = 10,
    status?: OrdersStatuses,
    sub_status?: OrdersSubStatuses,
    payment_method?: PaymentMethods,
    shipping_method?: ShippingMethods,
  ): Promise<ListOrdersResponseDto> {
    return this._adminOrdersRepository.listOrder(
      skip,
      take,
      status,
      sub_status,
      payment_method,
      shipping_method,
    );
  }

  async activeOrders(activeOrdersDto: StatusOrdersDto): Promise<OrderEntity[]> {
    const { ids } = activeOrdersDto;
    return await Promise.all(
      ids.map(async (id) => {
        return await this._adminOrdersRepository.activeOrder(id);
      }),
    );
  }

  async finishOrders(finishOrdersDto: StatusOrdersDto): Promise<OrderEntity[]> {
    const { ids } = finishOrdersDto;
    return await Promise.all(
      ids.map(async (id) => {
        return await this._adminOrdersRepository.finishOrder(id);
      }),
    );
  }

  async cancelOrders(cancelOrdersDto: StatusOrdersDto): Promise<OrderEntity[]> {
    const { ids } = cancelOrdersDto;
    return await Promise.all(
      ids.map(async (id) => {
        return await this._adminOrdersRepository.cancelOrder(id);
      }),
    );
  }
}
