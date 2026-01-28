import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { NewsColors, NewsStatuses, NewsTypes } from '@shared/enums';
import { v4 as uuidv4 } from 'uuid';
import { CommentsEntity } from '@src/entities/comments.entity';
import { Exclude } from 'class-transformer';
import { BannerEntity } from '@src/entities/banner.entity';
import { VideoEntity } from '@src/entities/video.entity';

@Entity({ name: 'news' })
export class NewsEntity {
  @PrimaryGeneratedColumn('uuid')
  id: uuidv4;

  @OneToMany(() => CommentsEntity, (comment) => comment.news, {
    cascade: true,
    eager: true,
  })
  @Exclude()
  comments: CommentsEntity[];

  @Column({ type: 'jsonb', nullable: false })
  title: string;

  @Column({ type: 'jsonb', nullable: false })
  description: string;

  @Column({ type: 'jsonb', nullable: false })
  text: string;

  @Column({
    type: 'enum',
    enum: NewsColors,
  })
  color: NewsColors;

  @Column({
    type: 'enum',
    enum: NewsTypes,
  })
  news_type: NewsTypes;

  @Column({
    type: 'enum',
    enum: NewsStatuses,
  })
  status: NewsStatuses;

  @Column({ type: 'text', array: true, nullable: true })
  images?: string[];

  @Column({ type: 'jsonb', nullable: false })
  banners: BannerEntity;

  @Column({ type: 'jsonb', nullable: false })
  videos: VideoEntity;

  @Column({ type: 'timestamptz', nullable: true, default: null })
  newsDate?: Date;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt: Date;
}
