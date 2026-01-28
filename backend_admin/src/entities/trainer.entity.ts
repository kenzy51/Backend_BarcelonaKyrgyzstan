import { Column, Entity } from 'typeorm';
import { TrainerRoles, TrainersStatuses, TrainerTypes } from '@shared/enums';
import { IsUrl } from 'class-validator';
import { AbstractEntity, MultiLanguageDTO } from '@shared/entities';

@Entity({ name: 'trainer' })
export class TrainerEntity extends AbstractEntity {
  @Column({ type: 'jsonb', nullable: false })
  firstname: MultiLanguageDTO;

  @Column({ type: 'jsonb', nullable: false })
  lastname: MultiLanguageDTO;

  @Column({ type: 'jsonb', nullable: false })
  description: MultiLanguageDTO;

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
