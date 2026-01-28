import { Column, Entity } from 'typeorm';
import { FinreportTypes, QuarterTypes } from '@shared/enums';
import { AbstractEntity } from '@shared/entities';
import { IsUrl } from 'class-validator';

@Entity({ name: 'finreport' })
export class FinreportEntity extends AbstractEntity {
  @Column({ type: 'jsonb', unique: true })
  title: string;

  @Column({ nullable: false })
  year: number;

  @Column({ nullable: false })
  @IsUrl()
  url: string;

  @Column({
    type: 'enum',
    enum: FinreportTypes,
  })
  finreport_type: FinreportTypes;

  @Column({
    type: 'enum',
    enum: QuarterTypes,
  })
  quarter_type: QuarterTypes;
}
