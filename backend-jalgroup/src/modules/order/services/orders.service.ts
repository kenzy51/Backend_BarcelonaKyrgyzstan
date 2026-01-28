import { OrdersRepository } from '@modules/order/repositories';
import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import {
  ArgumentCreateOrderItems,
  CreateOrdersDto,
  ListOrdersResponseDto,
} from '@modules/order/dto';
import {
  LanguageTypes,
  OrderItems,
  OrderType,
  OrdersStatuses,
  OrdersSubStatuses,
  PaymentMethods,
  ProductsType,
  ShippingMethods,
} from '@shared/enums';
import { IAccessPayload } from '@modules/auth/interface';
import { UserRepository } from '@modules/user/repositories';
import { ProductsRepository } from '@modules/product/repositories';
import { OrderEntity, OrderItemEntity } from '@src/entities';
import { errorNameEnum } from '@constants/error';

@Injectable()
export class OrdersService {
  constructor(
    private readonly _ordersRepository: OrdersRepository,
    private readonly _userRepository: UserRepository,
    private readonly _productsRepository: ProductsRepository,
  ) {}

  async listOrders(
    skip = 0,
    take = 10,
    userId: number,
    lang: LanguageTypes,
    payment_method?: PaymentMethods,
    shipping_method?: ShippingMethods,
    order_type?: OrderType,
  ): Promise<ListOrdersResponseDto> {
    return this._ordersRepository.listOrder(
      skip,
      take,
      userId,
      lang,
      payment_method,
      shipping_method,
      order_type,
    );
  }

  async createOrder(
    createOrdersDto: CreateOrdersDto,
    userPayload: IAccessPayload,
  ): Promise<any> {
    try {
      const customer = await this._userRepository.findById(userPayload.id);

      await this._ordersRepository.isLastOrderOlderThanHalfMinute(
        userPayload.id,
      );

      const orderArguments = await Promise.all(
        this.validatePostOrder(createOrdersDto),
      );

      if (
        createOrdersDto.payment_method === PaymentMethods.cash ||
        createOrdersDto.order_type === OrderType.reservation
      ) {
        await this.subtractQuantity(orderArguments);
      }

      const orderItemsPromises = orderArguments.map(async (el) => {
        const { product, quantity, size } = el;
        const item = await this._ordersRepository.saveOrderItem(
          product,
          quantity,
          size,
        );
        return item;
      });

      const orderItems = await Promise.all(orderItemsPromises);

      const totalCost = orderItems.reduce(
        (total, item) => total + item.true_price * item.quantity,
        0,
      );

      const order = await this._ordersRepository.saveOrders(
        createOrdersDto,
        customer,
        orderItems,
        totalCost,
      );
      await this.orderNotification(order.id);
      return order;
    } catch (error) {
      throw error;
    }
  }

  async revertOrder(orderId: number, userPayload: IAccessPayload) {
    const order = await this.validateRevertOrder(orderId, userPayload.id);
    if (
      order.payment_method === PaymentMethods.cash ||
      order.order_type === OrderType.reservation
    ) {
      await this.addQuantity(order.order_items);
    }
    await this._ordersRepository.updateOrder(orderId, {
      status: OrdersStatuses.canceled,
      sub_status: OrdersSubStatuses.returned,
    });
    return this._ordersRepository.findById(orderId);
  }

  private async orderNotification(orderId: number) {
    console.log(orderId);
  }

  private async subtractQuantity(orderArguments: ArgumentCreateOrderItems[]) {
    const groupedItems = this.groupedItemsById(orderArguments);

    for (const items of groupedItems) {
      const updateArguments = items.reduce(
        (acc: { id?: number; sizes?: any; quantity?: number }, cur) => {
          const { product } = cur;
          if (!acc.id) {
            acc.id = product.id;
            acc.sizes = product.sizes;
            acc.quantity = product.quantity;
          }
          if (cur.size) {
            acc.sizes[cur.size] = product.sizes[cur.size] - cur.quantity;
          }
          acc.quantity = acc.quantity - cur.quantity;
          return acc;
        },
        {},
      );
      if (updateArguments.sizes) {
        await this._productsRepository.updateSizesQuantityProduct(
          updateArguments.id,
          updateArguments.sizes,
          updateArguments.quantity,
        );
      } else {
        await this._productsRepository.updateQuantityProduct(
          updateArguments.id,
          updateArguments.quantity,
        );
      }
    }
  }

  private async addQuantity(orderItems: OrderItemEntity[]) {
    const groupedItems = this.groupedItemsById(orderItems);

    for (const items of groupedItems) {
      const updateArguments = items.reduce(
        (acc: { id?: number; sizes?: any; quantity?: number }, cur) => {
          const { product } = cur;
          if (!acc.id) {
            acc.id = product.id;
            acc.sizes = product.sizes;
            acc.quantity = product.quantity;
          }
          if (cur.size) {
            acc.sizes[cur.size] = product.sizes[cur.size] + cur.quantity;
          }
          acc.quantity = acc.quantity + cur.quantity;
          return acc;
        },
        {},
      );
      if (updateArguments.sizes) {
        await this._productsRepository.updateSizesQuantityProduct(
          updateArguments.id,
          updateArguments.sizes,
          updateArguments.quantity,
        );
      } else {
        await this._productsRepository.updateQuantityProduct(
          updateArguments.id,
          updateArguments.quantity,
        );
      }
    }
  }

  private groupedItemsById<T extends OrderItems[], R extends T[number]>(
    orderItems: T,
  ): R[][] {
    return orderItems.reduce((acc: R[][], cur: R) => {
      const existingGroup = acc.find(
        (group) => group[0]?.product.id === cur.product.id,
      );
      if (existingGroup) {
        existingGroup.push(cur);
      } else {
        acc.push([cur]);
      }
      return acc;
    }, [] as R[][]);
  }

  private validatePostOrder(
    createOrdersDto: CreateOrdersDto,
  ): Promise<ArgumentCreateOrderItems>[] {
    return createOrdersDto.productIds.map(async (el) => {
      const product = await this._productsRepository.findById(el.productId);

      if (!product) {
        throw new NotFoundException(errorNameEnum.PRODUCT_NOT_FOUND);
      }

      const sizeQuantity =
        product.sizes?.[el.size] !== undefined ? product.sizes[el.size] : 0;

      if (product.product_type !== ProductsType.none) {
        if (!sizeQuantity) {
          throw new BadRequestException({
            name: errorNameEnum.SIZE_NOT_FOUND,
            info: el.size,
          });
        }

        if (el.quantity > sizeQuantity) {
          throw new BadRequestException({
            name: errorNameEnum.NOT_ENOUGH_SIZES,
            info: el.size,
          });
        }
      } else {
        if (product.sizes) {
          throw new BadRequestException(errorNameEnum.SIZE_RANGE_REQUIRED);
        }

        if (el.quantity > product.quantity) {
          throw new BadRequestException(errorNameEnum.NOT_ENOUGH_QUANTITY);
        }
      }

      return {
        product,
        quantity: el.quantity,
        size: el.size,
      };
    });
  }

  private async validateRevertOrder(
    orderId: number,
    userId: number,
  ): Promise<OrderEntity> {
    const order = await this._ordersRepository.findById(orderId);
    if (!order) {
      throw new NotFoundException(errorNameEnum.ORDER_NOT_FOUND);
    }
    if (order.customer.id !== userId) {
      throw new ForbiddenException();
    }
    if (order.sub_status !== OrdersSubStatuses.checking) {
      throw new BadRequestException(errorNameEnum.CANCELING_ORDER_NOT_POSSIBLE);
    }
    return order;
  }
}
