import { Column, Entity, OneToMany } from 'typeorm';
import { CafeTypes } from '@shared/enums';
import { AbstractEntity } from '@shared/entities';
import { ServiceItemEntity } from '@src/entities/service-item.entity';
import { BannerEntity } from '@src/entities/banner.entity';
import { VideoEntity } from '@src/entities/video.entity';

@Entity({ name: 'cafe' })
export class CafeEntity extends AbstractEntity {
  @Column({ type: 'jsonb', unique: true })
  title: string;

  @Column({ type: 'jsonb', nullable: false })
  text: string;

  @Column({
    type: 'enum',
    enum: CafeTypes,
  })
  cafe_type: CafeTypes;

  @Column({ type: 'text', array: true, nullable: false })
  images: string[];

  @Column({ type: 'jsonb', nullable: false })
  banners: BannerEntity;

  @Column({ type: 'jsonb', nullable: true })
  videos: VideoEntity;

  @OneToMany(() => ServiceItemEntity, (serviceItem) => serviceItem.cafe)
  service_items: ServiceItemEntity[];
}
