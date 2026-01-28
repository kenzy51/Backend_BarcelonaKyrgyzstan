import { OrderEntity } from '@src/entities';
import { ListOrdersResponseDto } from '@modules/admin/order/dto';
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  OrdersStatuses,
  OrdersSubStatuses,
  PaymentMethods,
  ShippingMethods,
} from '@shared/enums';

@Injectable()
export class AdminOrdersRepository {
  constructor(
    @InjectRepository(OrderEntity)
    private readonly _orderRepository: Repository<OrderEntity>,
  ) {}

  async listOrder(
    skip: number,
    take: number,
    status?: OrdersStatuses,
    sub_status?: OrdersSubStatuses,
    payment_method?: PaymentMethods,
    shipping_method?: ShippingMethods,
  ): Promise<ListOrdersResponseDto> {
    const [category, amount] = await this._orderRepository.findAndCount({
      skip,
      take,
      where: {
        status,
        sub_status,
        payment_method,
        shipping_method,
      },
      order: { createdAt: 'DESC' },
      relations: ['order_items'],
    });
    return {
      amount,
      items: category,
    };
  }

  async findById(id: number): Promise<OrderEntity> {
    return this._orderRepository.findOne({
      where: { id },
      relations: ['order_items'],
    });
  }

  async findByOrderNumber(order_number: string): Promise<OrderEntity> {
    return this._orderRepository.findOne({
      where: { order_number },
      relations: ['order_items'],
    });
  }

  async activeOrder(id: number): Promise<OrderEntity> {
    await this._orderRepository.update(id, {
      status: OrdersStatuses.active,
      updatedAt: new Date(),
    });
    return this.findById(id);
  }

  async cancelOrder(id: number): Promise<OrderEntity> {
    await this._orderRepository.update(id, {
      status: OrdersStatuses.canceled,
      updatedAt: new Date(),
    });
    return this.findById(id);
  }

  async finishOrder(id: number): Promise<OrderEntity> {
    await this._orderRepository.update(id, {
      status: OrdersStatuses.finished,
      updatedAt: new Date(),
    });
    return this.findById(id);
  }
}
