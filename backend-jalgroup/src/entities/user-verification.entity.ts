import { Column, Entity, JoinColumn, OneToOne } from 'typeorm';
import { AbstractEntity } from '@shared/entities';
import { UserEntity } from '@src/entities';

@Entity({ name: 'userVerification' })
export class UserVerificationEntity extends AbstractEntity {
  @Column({ nullable: true })
  passwordVerificationCode?: string;

  @Column({ nullable: true, type: 'timestamptz' })
  lastPasswordVerificationCodeSentAt?: Date;

  @Column({ nullable: true })
  emailVerificationCode?: string;

  @Column({ nullable: true, type: 'timestamptz' })
  lastEmailVerificationCodeSentAt?: Date;

  @Column({ nullable: false, default: false })
  verifiedEmail: boolean;

  @Column({ nullable: false, default: false })
  registered?: boolean;

  @OneToOne(() => UserEntity, (user: UserEntity) => user.verification, {
    onDelete: 'CASCADE',
  })
  @JoinColumn()
  user: UserEntity;
}
