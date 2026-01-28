import {
  BeforeInsert,
  Column,
  CreateDateColumn,
  Entity,
  getRepository,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { NewsColors, NewsStatuses, NewsTypes } from '@shared/enums';
import { v4 as uuidv4 } from 'uuid';
import { MultiLanguageDTO } from '@shared/entities';
import { CommentsEntity } from '@src/entities/comments.entity';
import { Exclude } from 'class-transformer';
import { VideoDTO } from '@modules/admin/video/dto';
import { BannerDTO } from '@modules/admin/banner/dto';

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
  title: MultiLanguageDTO;

  @Column({ type: 'jsonb', nullable: false })
  description: MultiLanguageDTO;

  @Column({ type: 'jsonb', nullable: false })
  text: MultiLanguageDTO;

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

  @Column({ type: 'jsonb', nullable: true })
  banners: BannerDTO;

  @Column({ type: 'jsonb', nullable: true })
  videos: VideoDTO;

  @Column({ type: 'timestamptz', nullable: true, default: null })
  newsDate?: Date;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt: Date;

  @BeforeInsert()
  async checkTitleUniqueness() {
    const yourEntityRepository = getRepository(NewsEntity);
    const existingEntity = await yourEntityRepository.findOneBy({
      title: { ru: this.title.ru },
    });

    if (existingEntity) {
      throw new Error('Title is not unique');
    }
  }
}
