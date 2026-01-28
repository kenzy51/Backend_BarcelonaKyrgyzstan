import {
  OrderEntity,
  OrderItemEntity,
  ProductEntity,
  UserEntity,
} from '@src/entities';
import { CreateOrdersDto, ListOrdersResponseDto } from '@modules/order/dto';
import { HttpException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import {
  OrdersStatuses,
  OrdersSubStatuses,
  PaymentMethods,
  CombinedProductSizesType,
  ShippingMethods,
  OrderType,
  LanguageTypes,
} from '@shared/enums';
import { omit } from 'lodash';
import { generateOrderNumber } from '@shared/utils';
import { errorNameEnum } from '@constants/error';

@Injectable()
export class OrdersRepository {
  constructor(
    @InjectRepository(OrderEntity)
    private readonly _orderRepository: Repository<OrderEntity>,
    @InjectRepository(OrderItemEntity)
    private readonly _orderItemRepository: Repository<OrderItemEntity>,
  ) {}

  async listOrder(
    skip: number,
    take: number,
    userId: number,
    lang: LanguageTypes,
    payment_method?: PaymentMethods,
    shipping_method?: ShippingMethods,
    order_type?: OrderType,
  ): Promise<ListOrdersResponseDto> {
    const [orders, amount] = await this._orderRepository.findAndCount({
      skip,
      take,
      where: {
        customer: { id: userId },
        payment_method,
        shipping_method,
        order_type,
      },
      relations: ['order_items'],
      order: { createdAt: 'DESC' },
    });
    return {
      amount,
      items: orders,
    };
  }

  async findById(id: number): Promise<OrderEntity> {
    return await this._orderRepository.findOne({
      where: { id },
      relations: ['order_items'],
    });
  }

  async findByOrderNumber(order_number: string): Promise<OrderEntity> {
    return this._orderRepository.findOneBy({ order_number });
  }

  async saveOrders(
    createOrderDto: CreateOrdersDto,
    customer: UserEntity,
    order_items: OrderItemEntity[],
    cost: number,
  ): Promise<OrderEntity> {
    const orderCreate = this._orderRepository.create({
      ...omit(createOrderDto, ['productIds']),
      customer,
      order_items,
      cost,
      status: OrdersStatuses.active,
      sub_status: OrdersSubStatuses.unpaid,
      order_number: await Promise.race([generateOrderNumber()]),
    });
    const order = await this._orderRepository.save(orderCreate);
    return await this.findById(order.id);
  }

  async saveOrderItem(
    product: ProductEntity,
    quantity: number,
    size?: keyof CombinedProductSizesType,
  ): Promise<OrderItemEntity> {
    return this._orderItemRepository.save({
      true_price: product.current_price,
      quantity,
      product,
      size,
    });
  }

  async isLastOrderOlderThanHalfMinute(id: number): Promise<void> {
    const order = await this._orderRepository.findOne({
      relations: ['customer'],
      where: { customer: { id } },
      order: { createdAt: 'DESC' },
    });
    if (!order) return;
    const HALF_MINUTE = 30000;
    const timeSinceLastRefresh = Date.now() - order.createdAt?.getTime() ?? 0;
    if (timeSinceLastRefresh < HALF_MINUTE) {
      const time = Math.round((HALF_MINUTE / 2 - timeSinceLastRefresh) / 1000);
      throw new HttpException(
        { name: errorNameEnum.MANY_ORDERS_REQUESTS, info: time },
        429,
      );
    }
  }

  async updateOrder(
    orderId: number,
    updateFields: OrderEntity | Record<string, string>,
  ) {
    return this._orderRepository.update(orderId, updateFields);
  }
}
