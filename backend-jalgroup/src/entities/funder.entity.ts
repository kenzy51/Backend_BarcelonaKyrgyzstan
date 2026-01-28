import { Column, Entity } from 'typeorm';
import { FundersStatuses, FunderTypes, LanguageKeyType } from '@shared/enums';
import { IsUrl } from 'class-validator';
import { AbstractEntity } from '@shared/entities';

@Entity({ name: 'funder' })
export class FunderEntity extends AbstractEntity {
  @Column({ nullable: false })
  name: string;

  @Column({ type: 'jsonb', nullable: false })
  description: string | LanguageKeyType;

  @Column({
    type: 'enum',
    enum: FunderTypes,
  })
  funder_type: FunderTypes;

  @Column({
    type: 'enum',
    enum: FundersStatuses,
  })
  status: FundersStatuses;

  @Column({ nullable: false })
  @IsUrl()
  photo: string;

  @Column({ nullable: false })
  @IsUrl()
  url: string;
}
