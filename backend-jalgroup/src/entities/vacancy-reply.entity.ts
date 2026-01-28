import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { AbstractEntity } from '@shared/entities';
import { IsNotEmpty, IsOptional, IsUrl } from 'class-validator';
import { VacancyEntity } from '@src/entities/vacancy.entity';
import { VacancyReplyStatuses, VacancyTypes } from '@shared/enums';

@Entity({ name: 'vacancy-reply' })
export class VacancyReplyEntity extends AbstractEntity {
  @Column({ nullable: true })
  @IsOptional()
  name: string;

  @Column({ nullable: false })
  @IsNotEmpty()
  email: string;

  @Column({ nullable: false })
  @IsNotEmpty()
  phone: string;

  @Column({ nullable: false })
  @IsNotEmpty()
  @IsUrl()
  cv: string;

  @Column({ nullable: true })
  @IsOptional()
  coverLetter: string;

  @ManyToOne(
    () => VacancyEntity,
    (vacancy: VacancyEntity) => vacancy.vacancy_replies,
    {
      eager: true,
      nullable: false,
      onDelete: 'CASCADE',
    },
  )
  @JoinColumn()
  @Index()
  vacancy: VacancyEntity;

  @Column({
    type: 'enum',
    enum: VacancyReplyStatuses,
  })
  status: VacancyReplyStatuses;

  @Column({
    type: 'enum',
    enum: VacancyTypes,
  })
  vacancy_reply_type: VacancyTypes;
}
