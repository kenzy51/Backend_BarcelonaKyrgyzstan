import { Column, Entity } from 'typeorm';
import { ManagementsStatuses, ManagementTypes } from '@shared/enums';
import { IsUrl } from 'class-validator';
import { AbstractEntity, MultiLanguageDTO } from '@shared/entities';

@Entity({ name: 'management' })
export class ManagementEntity extends AbstractEntity {
  @Column({ type: 'jsonb', nullable: false, default: {} })
  firstname: MultiLanguageDTO;

  @Column({ type: 'jsonb', nullable: false, default: {} })
  lastname: MultiLanguageDTO;

  @Column({ type: 'jsonb', nullable: false, default: {} })
  description: MultiLanguageDTO;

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
