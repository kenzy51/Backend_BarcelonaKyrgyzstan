import { Column, Entity } from 'typeorm';
import { AbstractEntity } from '@shared/entities';
import { ApplicationsStatuses, ApplicationTypes } from '@shared/enums';

@Entity({ name: 'camp-application' })
export class ApplicationEntity extends AbstractEntity {
  @Column({ unique: true })
  email: string;

  @Column()
  phone: string;

  @Column()
  username: string;

  @Column({
    type: 'enum',
    enum: ApplicationTypes,
  })
  application_type: ApplicationTypes;

  @Column({
    type: 'enum',
    enum: ApplicationsStatuses,
  })
  status: ApplicationsStatuses;
}
