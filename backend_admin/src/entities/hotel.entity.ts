import {
  BeforeInsert,
  Column,
  Entity,
  getRepository,
  OneToMany,
} from 'typeorm';
import { HotelTypes } from '@shared/enums';
import { AbstractEntity, MultiLanguageDTO } from '@shared/entities';
import { ServiceItemEntity } from '@src/entities/service-item.entity';
import { VideoDTO } from '@modules/admin/video/dto';
import { BannerDTO } from '@modules/admin/banner/dto';

@Entity({ name: 'hotel' })
export class HotelEntity extends AbstractEntity {
  @Column({ type: 'jsonb', nullable: false })
  title: MultiLanguageDTO;

  @Column({ type: 'jsonb', nullable: false })
  text: MultiLanguageDTO;

  @Column({
    type: 'enum',
    enum: HotelTypes,
  })
  hotel_type: HotelTypes;

  @Column({ type: 'text', array: true, nullable: false })
  images: string[];

  @Column({ type: 'jsonb', nullable: false })
  banners: BannerDTO;

  @Column({ type: 'jsonb', nullable: true })
  videos: VideoDTO;

  @OneToMany(() => ServiceItemEntity, (serviceItem) => serviceItem.hotel)
  service_items: ServiceItemEntity[];

  @BeforeInsert()
  async checkTitleUniqueness() {
    const yourEntityRepository = getRepository(HotelEntity);
    const existingEntity = await yourEntityRepository.findOneBy({
      title: { ru: this.title.ru },
    });

    if (existingEntity) {
      throw new Error('Title is not unique');
    }
  }
}
