import {
  BeforeInsert,
  Column,
  Entity,
  getRepository,
  OneToMany,
} from 'typeorm';
import { AbstractEntity, MultiLanguageDTO } from '@shared/entities';
import { ProductEntity } from '@src/entities/product.entity';
import { IsUrl } from 'class-validator';
import { Exclude } from 'class-transformer';

@Entity({ name: 'product-category' })
export class ProductCategoryEntity extends AbstractEntity {
  @Column({ type: 'jsonb', nullable: false })
  name: MultiLanguageDTO;

  @Column({ type: 'jsonb', nullable: false })
  description: MultiLanguageDTO;

  @Column({ nullable: false })
  @IsUrl()
  image: string;

  @OneToMany(() => ProductEntity, (product) => product.category)
  products: ProductEntity[];

  @Column({ default: false })
  @Exclude()
  favorite: boolean;

  @Column({ nullable: false, default: false })
  isRecommendation: boolean;

  @Column({ nullable: false, default: false })
  isMain: boolean;

  @BeforeInsert()
  async checkTitleUniqueness() {
    const yourEntityRepository = getRepository(ProductCategoryEntity);
    const existingEntity = await yourEntityRepository.findOneBy({
      name: { ru: this.name.ru },
    });

    if (existingEntity) {
      throw new Error('Name is not unique');
    }
  }
}
