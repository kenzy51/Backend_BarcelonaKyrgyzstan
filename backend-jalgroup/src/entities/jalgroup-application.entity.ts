import { Column, Entity } from 'typeorm';
import { AbstractEntity } from '@shared/entities';
import { JalgroupApplicationsStatuses } from '@shared/enums';

@Entity({ name: 'jalgroup-application' })
export class JalgroupApplicationEntity extends AbstractEntity {
  @Column({ nullable: true })
  email: string;

  @Column()
  phone: string;

  @Column({ nullable: true })
  lastname: string;

  @Column()
  name: string;

  @Column()
  text: string;

  @Column({
    type: 'enum',
    enum: JalgroupApplicationsStatuses,
  })
  status: JalgroupApplicationsStatuses;
}
