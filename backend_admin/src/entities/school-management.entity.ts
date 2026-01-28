import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { IsUrl } from 'class-validator';
import { AbstractEntity, MultiLanguageDTO } from '@shared/entities';
import {
  SchoolManagementsStatuses,
  SchoolManagementTypes,
} from '@shared/enums';
import { SchoolEntity } from '@src/entities';

@Entity({ name: 'school-management' })
export class SchoolManagementEntity extends AbstractEntity {
  @Column({ type: 'jsonb', nullable: false, default: {} })
  firstname: MultiLanguageDTO;

  @Column({ type: 'jsonb', nullable: false, default: {} })
  lastname: MultiLanguageDTO;

  @Column({
    type: 'enum',
    enum: SchoolManagementTypes,
  })
  school_management_type: SchoolManagementTypes;

  @Column({
    type: 'enum',
    enum: SchoolManagementsStatuses,
  })
  status: SchoolManagementsStatuses;

  @Column({ nullable: false })
  @IsUrl()
  photo: string;

  @ManyToOne(() => SchoolEntity, (school: SchoolEntity) => school.managements, {
    eager: true,
    nullable: false,
    onDelete: 'CASCADE',
  })
  @JoinColumn()
  @Index()
  school: SchoolEntity;
}
