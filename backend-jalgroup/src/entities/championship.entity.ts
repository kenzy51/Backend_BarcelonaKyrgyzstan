import { Column, Entity, OneToMany } from 'typeorm';
import { AbstractEntity } from '@shared/entities';
import { VideoEntity } from '@src/entities/video.entity';
import { ServiceItemEntity } from '@src/entities/service-item.entity';

@Entity({ name: 'championship' })
export class ChampionshipEntity extends AbstractEntity {
  @Column({ type: 'jsonb', nullable: false })
  title: string;

  @Column({ type: 'jsonb', nullable: false })
  text: string;

  @Column({ type: 'jsonb', nullable: true })
  videos: VideoEntity;

  @OneToMany(() => ServiceItemEntity, (serviceItem) => serviceItem.championship)
  service_items: ServiceItemEntity[];
}
