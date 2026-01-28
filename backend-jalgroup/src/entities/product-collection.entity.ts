import { Column, Entity, OneToMany } from 'typeorm';
import { AbstractEntity } from '@shared/entities';
import { ProductEntity } from '@src/entities';
import { IsUrl } from 'class-validator';
import { LanguageKeyType } from '@shared/enums';

@Entity({ name: 'product-collection' })
export class ProductCollectionEntity extends AbstractEntity {
  @Column({ nullable: false, unique: true, type: 'jsonb' })
  name: string | LanguageKeyType;

  @Column({ nullable: false, type: 'jsonb' })
  description: string;

  @Column({ nullable: false })
  @IsUrl()
  image: string;

  @Column({ nullable: false, default: false })
  isMain: boolean;

  @Column({ nullable: false, default: false })
  isRecommendation: boolean;

  @OneToMany(() => ProductEntity, (product) => product.collection)
  products: ProductEntity[];
}
