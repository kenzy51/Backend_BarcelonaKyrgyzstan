import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  OneToOne,
  UpdateDateColumn,
} from 'typeorm';
import { AbstractEntity } from '@shared/entities';
import { CommentsEntity } from './comments.entity';

@Entity({ name: 'comment-reply-read' })
export class ReplyReadEntity extends AbstractEntity {
  @OneToOne(() => CommentsEntity, (item: CommentsEntity) => item.id, {
    nullable: true,
    eager: true,
    onDelete: 'CASCADE',
  })
  @JoinColumn()
  comment: CommentsEntity;

  @Column({ nullable: false, type: Boolean, default: false })
  read: boolean;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt: Date;
}
