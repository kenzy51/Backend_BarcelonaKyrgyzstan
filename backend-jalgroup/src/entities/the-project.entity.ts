import { Column, Entity } from 'typeorm';
import { AbstractEntity, ResourcesDto } from '@shared/entities';
import { BannerEntity } from '@src/entities/banner.entity';
import { VideoEntity } from '@src/entities/video.entity';

@Entity({ name: 'the-project' })
export class TheProjectEntity extends AbstractEntity {
  @Column({ unique: true })
  title: string;

  @Column({ nullable: false })
  text: string;

  @Column({ type: 'jsonb', nullable: false })
  banners: BannerEntity;

  @Column({ type: 'jsonb', nullable: true })
  videos: VideoEntity;

  @Column({ type: 'jsonb', nullable: false, default: [] })
  resources: ResourcesDto[];

  @Column({ type: 'text', array: true, nullable: false })
  images?: string[];
}
