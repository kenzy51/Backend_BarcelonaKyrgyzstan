import { Column, Entity, OneToMany } from 'typeorm';
import { AbstractEntity } from '@shared/entities';
import { ProductEntity } from '@src/entities/product.entity';
import { IsBoolean, IsUrl } from 'class-validator';
import { Exclude } from 'class-transformer';
import { LanguageKeyType } from '@shared/enums';

@Entity({ name: 'product-category' })
export class ProductCategoryEntity extends AbstractEntity {
  @Column({ nullable: false, unique: true, type: 'jsonb' })
  name: string | LanguageKeyType;

  @Column({ nullable: false, type: 'jsonb' })
  description: string | LanguageKeyType;

  @Column({ nullable: false })
  @IsUrl()
  image: string;

  @Column({ default: false })
  @Exclude()
  favorite: boolean;

  @Column({ nullable: false, default: false })
  @IsBoolean()
  isRecommendation: boolean;

  @OneToMany(() => ProductEntity, (product) => product.category)
  products: ProductEntity[];
}
