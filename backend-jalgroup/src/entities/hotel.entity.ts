import { Column, Entity, OneToMany } from 'typeorm';
import { HotelTypes } from '@shared/enums';
import { AbstractEntity } from '@shared/entities';
import { ServiceItemEntity } from '@src/entities/service-item.entity';
import { BannerEntity } from '@src/entities/banner.entity';
import { VideoEntity } from '@src/entities/video.entity';

@Entity({ name: 'hotel' })
export class HotelEntity extends AbstractEntity {
  @Column({ type: 'jsonb', nullable: false })
  title: string;

  @Column({ type: 'jsonb', nullable: false })
  text: string;

  @Column({
    type: 'enum',
    enum: HotelTypes,
  })
  hotel_type: HotelTypes;

  @Column({ type: 'text', array: true, nullable: false })
  images: string[];

  @Column({ type: 'jsonb', nullable: false })
  banners: BannerEntity;

  @Column({ type: 'jsonb', nullable: true })
  videos: VideoEntity;

  @OneToMany(() => ServiceItemEntity, (serviceItem) => serviceItem.hotel)
  service_items: ServiceItemEntity[];
}
