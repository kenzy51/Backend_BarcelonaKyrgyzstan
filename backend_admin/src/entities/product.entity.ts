import {
  BeforeInsert,
  BeforeUpdate,
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
} from 'typeorm';
import { AbstractEntity, MultiLanguageDTO } from '@shared/entities';
import {
  CombinedProductSizesType,
  ProductsAvailableStatus,
  ProductsColors,
  ProductsSex,
  ProductsStatuses,
  ProductsType,
} from '@shared/enums';
import {
  OrderItemEntity,
  ProductCategoryEntity,
  ProductCollectionEntity,
} from '@src/entities';
import { Exclude } from 'class-transformer';

@Entity({ name: 'product' })
export class ProductEntity extends AbstractEntity {
  @Column({ type: 'jsonb', nullable: false })
  name: MultiLanguageDTO;

  @Column({ type: 'jsonb', nullable: false })
  description: MultiLanguageDTO;

  @Column({
    type: 'enum',
    enum: ProductsStatuses,
  })
  status: ProductsStatuses;

  @Column({
    type: 'enum',
    enum: ProductsAvailableStatus,
  })
  product_status: ProductsAvailableStatus;

  @Column({ type: 'text', array: true, nullable: true })
  images?: string[];

  @Column({ nullable: false })
  sold_amount: number;

  @Column({
    type: 'enum',
    enum: ProductsColors,
  })
  color: ProductsColors;

  @Column({ nullable: true })
  current_price: number;

  @Column({ nullable: true })
  old_price: number;

  @Column({ nullable: true, default: 0 })
  quantity?: number;

  @Column({
    type: 'enum',
    enum: ProductsSex,
  })
  product_sex: ProductsSex;

  @Column({
    type: 'enum',
    enum: ProductsType,
  })
  product_type: ProductsType;

  @Column({
    type: 'jsonb',
    nullable: true,
  })
  sizes?: CombinedProductSizesType;

  @ManyToOne(
    () => ProductCategoryEntity,
    (category: ProductCategoryEntity) => category.products,
    { eager: true, nullable: false, onDelete: 'CASCADE' },
  )
  @JoinColumn()
  @Index()
  category: ProductCategoryEntity;

  @ManyToOne(
    () => ProductCollectionEntity,
    (collection: ProductCollectionEntity) => collection.products,
    { eager: true, nullable: false, onDelete: 'CASCADE' },
  )
  @JoinColumn()
  @Index()
  collection: ProductCollectionEntity;

  @OneToMany(
    () => OrderItemEntity,
    (orderItem: OrderItemEntity) => orderItem.product,
    { nullable: true },
  )
  @Exclude()
  order_item?: OrderItemEntity;

  @BeforeInsert()
  @BeforeUpdate()
  quantityUpdate() {
    if (this.sizes) {
      this.quantity = Object.values(this.sizes).reduce(
        (acc, current) => acc + current,
        0,
      );
    }
  }
}
