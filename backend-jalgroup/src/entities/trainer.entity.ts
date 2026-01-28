import { Column, Entity } from 'typeorm';
import { TrainerRoles, TrainersStatuses, TrainerTypes } from '@shared/enums';
import { IsUrl } from 'class-validator';
import { AbstractEntity } from '@shared/entities';

@Entity({ name: 'trainer' })
export class TrainerEntity extends AbstractEntity {
  @Column({ nullable: false })
  firstname: string;

  @Column({ nullable: false })
  lastname: string;

  @Column({ nullable: false, type: 'jsonb' })
  description: string;

  @Column({
    type: 'enum',
    enum: TrainerTypes,
  })
  trainer_type: TrainerTypes;

  @Column({
    type: 'enum',
    enum: TrainerRoles,
    default: TrainerRoles.trainer,
  })
  role_type: TrainerRoles;

  @Column({
    type: 'enum',
    enum: TrainersStatuses,
  })
  status: TrainersStatuses;

  @Column({ nullable: false })
  @IsUrl()
  photo: string;
}
