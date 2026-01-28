import { OrderItemEntity } from '@src/entities';
import { ArgumentCreateOrderItems } from '@src/modules/order/dto';

export enum OrdersStatuses {
  active = 'active',
  canceled = 'canceled',
  finished = 'finished',
}

export enum OrdersSubStatuses {
  unpaid = 'unpaid',
  paid = 'paid',
  rejected = 'rejected',
  returned = 'returned',
  checking = 'checking',
  delivered = 'delivered',
}

export enum PaymentMethods {
  cash = 'cash',
  card = 'card',
}

export enum ShippingMethods {
  pickup = 'pickup',
  delivery = 'delivery',
}

export enum OrderType {
  reservation = 'reservation',
  buying = 'buying',
}

export type OrderItems = ArgumentCreateOrderItems | OrderItemEntity;
