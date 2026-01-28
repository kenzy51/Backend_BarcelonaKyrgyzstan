import { Column, Entity } from 'typeorm';
import { AbstractEntity, MultiLanguageDTO } from '@shared/entities';
import { VideoDTO } from '@modules/admin/video/dto';
import { BannerDTO } from '@modules/admin/banner/dto';
import { ResourcesDto } from '@shared/dto';

@Entity({ name: 'the-project' })
export class TheProjectEntity extends AbstractEntity {
  @Column({ type: 'jsonb', nullable: false })
  title: MultiLanguageDTO;

  @Column({ type: 'jsonb', nullable: false })
  text: MultiLanguageDTO;

  @Column({ type: 'jsonb', nullable: false })
  banners: BannerDTO;

  @Column({ type: 'jsonb', nullable: true })
  videos: VideoDTO;

  @Column({ type: 'jsonb', nullable: false, default: [] })
  resources: ResourcesDto[];

  @Column({ type: 'text', array: true, nullable: false })
  images?: string[];
}
