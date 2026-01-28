import {
  BeforeInsert,
  Column,
  Entity,
  getRepository,
  OneToMany,
} from 'typeorm';
import { CafeTypes } from '@shared/enums';
import { AbstractEntity, MultiLanguageDTO } from '@shared/entities';
import { ServiceItemEntity } from '@src/entities/service-item.entity';
import { BannerDTO } from '@modules/admin/banner/dto';
import { VideoDTO } from '@modules/admin/video/dto';

@Entity({ name: 'cafe' })
export class CafeEntity extends AbstractEntity {
  @Column({ type: 'jsonb', nullable: false })
  title: MultiLanguageDTO;

  @Column({ type: 'jsonb', nullable: false })
  text: MultiLanguageDTO;

  @Column({
    type: 'enum',
    enum: CafeTypes,
  })
  cafe_type: CafeTypes;

  @Column({ type: 'text', array: true, nullable: false })
  images: string[];

  @Column({ type: 'jsonb', nullable: false })
  banners: BannerDTO;

  @Column({ type: 'jsonb', nullable: true })
  videos: VideoDTO;

  @OneToMany(() => ServiceItemEntity, (serviceItem) => serviceItem.cafe)
  service_items: ServiceItemEntity[];

  @BeforeInsert()
  async checkTitleUniqueness() {
    const yourEntityRepository = getRepository(CafeEntity);
    const existingEntity = await yourEntityRepository.findOneBy({
      title: { ru: this.title.ru },
    });

    if (existingEntity) {
      throw new Error('Title is not unique');
    }
  }
}
