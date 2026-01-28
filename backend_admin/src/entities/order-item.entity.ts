import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { AbstractEntity } from '@shared/entities';
import { OrderEntity, ProductEntity } from '@src/entities';
import { CombinedProductSizesType } from '@shared/enums';

@Entity({ name: 'order-item' })
export class OrderItemEntity extends AbstractEntity {
  @Column({ nullable: false })
  quantity: number;

  @Column({ nullable: false })
  true_price: number;

  @Column({ nullable: true, type: String })
  size?: keyof CombinedProductSizesType;

  @ManyToOne(
    () => ProductEntity,
    (product: ProductEntity) => product.order_item,
    { eager: true, nullable: false, onDelete: 'CASCADE' },
  )
  @JoinColumn()
  product: ProductEntity;

  @ManyToOne(() => OrderEntity, (order: OrderEntity) => order.order_items, {
    eager: true,
    nullable: true,
    onDelete: 'CASCADE',
  })
  @JoinColumn()
  @Index()
  order: OrderEntity;
}
