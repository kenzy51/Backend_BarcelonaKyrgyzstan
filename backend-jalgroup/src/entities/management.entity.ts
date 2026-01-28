import { Column, Entity } from 'typeorm';
import { ManagementsStatuses, ManagementTypes } from '@shared/enums';
import { IsUrl } from 'class-validator';
import { AbstractEntity } from '@shared/entities';

@Entity({ name: 'management' })
export class ManagementEntity extends AbstractEntity {
  @Column({ nullable: false })
  firstname: string;

  @Column({ nullable: false })
  lastname: string;

  @Column({ type: 'jsonb', nullable: false })
  description: string;

  @Column({
    type: 'enum',
    enum: ManagementTypes,
  })
  management_type: ManagementTypes;

  @Column({
    type: 'enum',
    enum: ManagementsStatuses,
  })
  status: ManagementsStatuses;

  @Column({ nullable: false })
  @IsUrl()
  photo: string;
}
