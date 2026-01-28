import { Entity, JoinColumn, ManyToOne, OneToOne } from 'typeorm';
import { AbstractEntity } from '@shared/entities';
import { BannerLangRelationEntity } from './banner-relations.entity';
import { VideoLangRelationEntity } from './video-relations.entity';

@Entity({ name: 'experience-mainpage' })
export class ExperienceMainpageEntity extends AbstractEntity {
  @ManyToOne(() => BannerLangRelationEntity, {
    onDelete: 'CASCADE',
    cascade: ['insert', 'update'],
    eager: true,
  })
  @JoinColumn()
  leftBanner: BannerLangRelationEntity;

  @ManyToOne(() => BannerLangRelationEntity, {
    onDelete: 'CASCADE',
    cascade: ['insert', 'update'],
    eager: true,
  })
  @JoinColumn()
  centerBanner: BannerLangRelationEntity;

  @ManyToOne(() => BannerLangRelationEntity, {
    onDelete: 'CASCADE',
    cascade: ['insert', 'update'],
    eager: true,
  })
  @JoinColumn()
  rightBanner: BannerLangRelationEntity;

  @OneToOne(() => VideoLangRelationEntity, {
    cascade: ['insert', 'update'],
    eager: true,
  })
  @JoinColumn()
  videos: VideoLangRelationEntity;
}
