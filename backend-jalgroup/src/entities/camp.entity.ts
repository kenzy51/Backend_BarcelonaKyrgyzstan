import { Column, Entity, OneToMany } from 'typeorm';
import { CampTypes } from '@shared/enums';
import { AbstractEntity } from '@shared/entities';
import { ServiceItemEntity } from '@src/entities/service-item.entity';
import { BannerEntity } from '@src/entities/banner.entity';
import { VideoEntity } from '@src/entities/video.entity';

@Entity({ name: 'camp' })
export class CampEntity extends AbstractEntity {
  @Column({ type: 'jsonb', unique: true })
  title: string;

  @Column({ type: 'jsonb', nullable: false })
  text: string;

  @Column({
    type: 'enum',
    enum: CampTypes,
  })
  camp_type: CampTypes;

  @Column({ type: 'text', array: true, nullable: false })
  images: string[];

  @Column({ type: 'jsonb', nullable: false })
  banners: BannerEntity;

  @Column({ type: 'jsonb', nullable: true })
  videos: VideoEntity;

  @OneToMany(() => ServiceItemEntity, (serviceItem) => serviceItem.camp)
  service_items: ServiceItemEntity[];
}
