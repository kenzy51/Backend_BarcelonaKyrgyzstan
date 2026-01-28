import {
  BeforeInsert,
  Column,
  Entity,
  getRepository,
  OneToMany,
} from 'typeorm';
import { AbstractEntity, MultiLanguageDTO } from '@shared/entities';
import { ProductEntity } from '@src/entities';
import { IsUrl } from 'class-validator';

@Entity({ name: 'product-collection' })
export class ProductCollectionEntity extends AbstractEntity {
  @Column({ type: 'jsonb', nullable: false })
  name: MultiLanguageDTO;

  @Column({ type: 'jsonb', nullable: false })
  description: MultiLanguageDTO;

  @Column({ nullable: false })
  @IsUrl()
  image: string;

  @Column({ nullable: false, default: false })
  isMain: boolean;

  @Column({ nullable: false, default: false })
  isRecommendation: boolean;

  @OneToMany(() => ProductEntity, (product) => product.collection)
  products: ProductEntity[];

  @BeforeInsert()
  async checkTitleUniqueness() {
    const yourEntityRepository = getRepository(ProductCollectionEntity);
    const existingEntity = await yourEntityRepository.findOneBy({
      name: { ru: this.name.ru },
    });

    if (existingEntity) {
      throw new Error('Name is not unique');
    }
  }
}
