import {
  BeforeInsert,
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
} from 'typeorm';
import { AbstractEntity, RecepientDTO } from '@shared/entities';
import {
  OrdersStatuses,
  OrdersSubStatuses,
  OrderType,
  PaymentMethods,
  ShippingMethods,
} from '@shared/enums';
import { UserEntity, OrderItemEntity } from '@src/entities';

@Entity({ name: 'order' })
export class OrderEntity extends AbstractEntity {
  @Column({ nullable: false, unique: true })
  order_number: string;

  @Column({
    type: 'enum',
    enum: OrdersStatuses,
  })
  status: OrdersStatuses;

  @Column({
    type: 'enum',
    enum: OrdersSubStatuses,
  })
  sub_status: OrdersSubStatuses;

  @Column({
    type: 'enum',
    enum: PaymentMethods,
  })
  payment_method: PaymentMethods;

  @Column({
    type: 'enum',
    enum: ShippingMethods,
  })
  shipping_method: ShippingMethods;

  @Column({ nullable: false })
  cost: number;

  @Column({ type: 'jsonb', nullable: false })
  recepient: RecepientDTO;

  @Column({ type: 'timestamptz', nullable: true })
  end_date: Date;

  @Column({ enum: OrderType, nullable: false })
  order_type: OrderType;

  @Column({ type: 'timestamptz', nullable: true })
  reservation_time?: Date;

  @OneToMany(() => OrderItemEntity, (orderItem) => orderItem.order)
  order_items: OrderItemEntity[];

  @ManyToOne(() => UserEntity, (user: UserEntity) => user.orders, {
    eager: true,
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn()
  @Index()
  customer: UserEntity;

  @BeforeInsert()
  private createReservationTime() {
    if (this.order_type == OrderType.reservation) {
      const currentDate = new Date();
      this.reservation_time = new Date(
        currentDate.setDate(currentDate.getDate() + 3),
      );
    }
  }
}
