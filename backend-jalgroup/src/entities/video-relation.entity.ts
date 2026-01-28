import { Entity, JoinColumn, ManyToOne } from 'typeorm';
import { VideoEntity } from './video.entity';
import { AbstractEntity } from '@shared/entities';

@Entity({ name: 'video-lang-relation' })
export class VideoLangRelationEntity extends AbstractEntity {
  @ManyToOne(() => VideoEntity, {
    eager: true,
    onUpdate: 'CASCADE',
    onDelete: 'SET NULL',
  })
  @JoinColumn()
  en: VideoEntity;

  @ManyToOne(() => VideoEntity, {
    eager: true,
    onUpdate: 'CASCADE',
    onDelete: 'SET NULL',
  })
  @JoinColumn()
  ru: VideoEntity;

  @ManyToOne(() => VideoEntity, {
    eager: true,
    onUpdate: 'CASCADE',
    onDelete: 'SET NULL',
  })
  @JoinColumn()
  ky: VideoEntity;
}
