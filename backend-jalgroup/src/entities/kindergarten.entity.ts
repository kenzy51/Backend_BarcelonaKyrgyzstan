import { Column, Entity } from 'typeorm';
import { KindergartenTypes } from '@shared/enums';
import { AbstractEntity } from '@shared/entities';
import { BannerEntity } from '@src/entities/banner.entity';
import { VideoEntity } from '@src/entities/video.entity';

@Entity({ name: 'kindergarten' })
export class KindergartenEntity extends AbstractEntity {
  @Column({ type: 'jsonb', nullable: false })
  title: string;

  @Column({ type: 'jsonb', nullable: false })
  text: string;

  @Column({
    type: 'enum',
    enum: KindergartenTypes,
  })
  kindergarten_type: KindergartenTypes;

  @Column({ type: 'text', array: true, nullable: false })
  images: string[];

  @Column({ type: 'jsonb', nullable: false })
  banners: BannerEntity;

  @Column({ type: 'jsonb', nullable: true })
  videos: VideoEntity;
}
