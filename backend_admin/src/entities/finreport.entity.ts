import { BeforeInsert, Column, Entity, getRepository } from 'typeorm';
import { FinreportTypes, QuarterTypes } from '@shared/enums';
import { AbstractEntity, MultiLanguageDTO } from '@shared/entities';
import { IsUrl } from 'class-validator';

@Entity({ name: 'finreport' })
export class FinreportEntity extends AbstractEntity {
  @Column({ type: 'jsonb', nullable: false })
  title: MultiLanguageDTO;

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

  @BeforeInsert()
  async checkTitleUniqueness() {
    const yourEntityRepository = getRepository(FinreportEntity);
    const existingEntity = await yourEntityRepository.findOneBy({
      title: { ru: this.title.ru },
    });

    if (existingEntity) {
      throw new Error('Title is not unique');
    }
  }
}
