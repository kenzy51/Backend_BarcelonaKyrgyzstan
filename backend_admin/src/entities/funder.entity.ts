import { Column, Entity } from 'typeorm';
import { FundersStatuses, FunderTypes } from '@shared/enums';
import { IsUrl } from 'class-validator';
import { AbstractEntity, MultiLanguageDTO } from '@shared/entities';

@Entity({ name: 'funder' })
export class FunderEntity extends AbstractEntity {
  @Column({ nullable: false, type: 'jsonb', default: {} })
  name: MultiLanguageDTO;

  @Column({ type: 'jsonb', nullable: false })
  description: MultiLanguageDTO;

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
