import { Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BannerEntity } from './banner.entity';
import { AbstractEntity } from '@shared/entities';

@Entity({ name: 'banner-lang-relation' })
export class BannerLangRelationEntity extends AbstractEntity {
  @ManyToOne(() => BannerEntity, {
    eager: true,
    onDelete: 'SET NULL',
  })
  @JoinColumn()
  en: BannerEntity;

  @ManyToOne(() => BannerEntity, {
    eager: true,
    onDelete: 'SET NULL',
  })
  @JoinColumn()
  ru: BannerEntity;

  @ManyToOne(() => BannerEntity, {
    eager: true,
    onDelete: 'SET NULL',
  })
  @JoinColumn()
  ky: BannerEntity;
}
