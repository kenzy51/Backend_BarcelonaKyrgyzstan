import { Column, Entity } from 'typeorm';
import { AbstractEntity } from '@shared/entities';
import { Exclude } from 'class-transformer';
import { AdminRolesTypes } from '@shared/enums';

@Entity({ name: 'admin' })
export class AdminEntity extends AbstractEntity {
  @Column({ unique: true })
  username: string;

  @Column()
  @Exclude()
  passwordHash: string;

  @Column()
  @Exclude()
  lastPasswordResetDate: Date;

  @Column({
    type: 'enum',
    enum: AdminRolesTypes,
  })
  role: AdminRolesTypes;
}
