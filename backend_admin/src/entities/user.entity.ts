import { Column, Entity, JoinColumn, OneToMany, OneToOne } from 'typeorm';
import { AbstractEntity } from '@shared/entities';
import { Exclude } from 'class-transformer';
import {
  CommentsEntity,
  OrderEntity,
  UserVerificationEntity,
} from '@src/entities';
import { UsersStatuses } from '@shared/enums';
import { AuthProvider } from '@constants/index';

@Entity({ name: 'user' })
export class UserEntity extends AbstractEntity {
  @Column({ unique: true })
  email: string;

  @Column({ nullable: true })
  @Exclude()
  passwordHash?: string;

  @Column()
  @Exclude()
  lastPasswordResetDate: Date;

  @Column({ nullable: true })
  name?: string;

  @Column({ nullable: true })
  lastname?: string;

  @Column({ unique: true, default: null, nullable: true })
  phone: string;

  @Column({
    type: 'enum',
    enum: UsersStatuses,
    default: UsersStatuses.active,
  })
  status: UsersStatuses;

  @OneToMany(() => CommentsEntity, (comment: CommentsEntity) => comment.author)
  comments: CommentsEntity[];

  @OneToMany(() => CommentsEntity, (comment: CommentsEntity) => comment.reply)
  commentreplies: CommentsEntity[];

  @OneToOne(() => UserVerificationEntity, {
    eager: true,
    cascade: ['insert', 'update'],
  })
  @Exclude()
  @JoinColumn()
  verification: UserVerificationEntity;

  @OneToMany(() => OrderEntity, (orders) => orders.customer)
  orders: OrderEntity[];

  @Column({
    type: 'timestamp',
    nullable: true,
  })
  @Exclude()
  destructAt: Date;

  @Column({ nullable: true, unique: true })
  @Exclude()
  gg_id: string;

  @Column({ nullable: true, unique: true })
  @Exclude()
  fb_id: string;

  @Column({ nullable: true, unique: true })
  @Exclude()
  y_id: string;

  @Column({
    enum: AuthProvider,
    array: true,
    type: String,
    default: [AuthProvider.local],
  })
  providers: AuthProvider[];
}
