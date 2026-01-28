import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  UpdateDateColumn,
} from 'typeorm';
import { NewsEntity } from './news.entity';
import { UserEntity } from './user.entity';
import { AbstractEntity } from '@shared/entities';
import { Exclude } from 'class-transformer';

@Entity({ name: 'comments' })
export class CommentsEntity extends AbstractEntity {
  @ManyToOne(() => NewsEntity, (news: NewsEntity) => news.comments, {
    nullable: false,
    onDelete: 'CASCADE',
  })
  @Exclude()
  news: NewsEntity;

  @ManyToOne(() => UserEntity, (user: UserEntity) => user.comments, {
    eager: true,
    nullable: false,
  })
  author: UserEntity;

  @Column({ nullable: false, type: 'varchar', length: 750 })
  text: string;

  @Column({ nullable: false, default: false })
  isEdited: boolean;

  @ManyToOne(() => CommentsEntity, { nullable: true, onDelete: 'CASCADE' })
  @Exclude()
  parent: CommentsEntity;

  @ManyToOne(() => UserEntity, (user: UserEntity) => user.commentreplies, {
    eager: true,
    nullable: true,
    onDelete: 'SET NULL',
  })
  reply: UserEntity;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt: Date;
}
