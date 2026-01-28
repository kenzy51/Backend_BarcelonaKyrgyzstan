import { Column, Entity, Index, JoinColumn, OneToOne } from 'typeorm';
import { AbstractEntity } from '@shared/entities';
import { Exclude } from 'class-transformer';
import { UserVerificationEntity } from '@src/entities/user-verification.entity';

@Entity({ name: 'user' })
export class UserEntity extends AbstractEntity {
  @Column({ unique: true })
  email: string;

  @Column({ nullable: true })
  @Exclude()
  passwordHash?: string;

  @Column({ nullable: true })
  @Exclude()
  passwordSalt?: string;

  @Column()
  @Exclude()
  lastPasswordResetDate: Date;

  @Column({ nullable: true })
  name?: string;

  @OneToOne(
    () => UserVerificationEntity,
    (verification: UserVerificationEntity) => verification.user,
    { eager: true, nullable: false, onDelete: 'CASCADE' },
  )
  @JoinColumn()
  @Index()
  @Exclude()
  verification: UserVerificationEntity;
}
