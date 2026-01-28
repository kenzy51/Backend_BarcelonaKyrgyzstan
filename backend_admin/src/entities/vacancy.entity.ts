import { Column, Entity, OneToMany } from 'typeorm';
import {
  VacancyCities,
  VacancyEmploymentTypes,
  VacancyExperienceTypes,
  VacancyStatuses,
  VacancyTypes,
  VacancyWorkTypes,
} from '@shared/enums';
import { AbstractEntity, MultiLanguageDTO } from '@shared/entities';
import { VacancyReplyEntity } from '@src/entities/vacancy-reply.entity';

@Entity({ name: 'vacancy' })
export class VacancyEntity extends AbstractEntity {
  @Column({ type: 'jsonb', nullable: false })
  title: MultiLanguageDTO;

  @Column({ type: 'jsonb', nullable: false })
  description: MultiLanguageDTO;

  @Column({ type: 'jsonb', nullable: false })
  work_conditions: MultiLanguageDTO;

  @Column({ type: 'jsonb', nullable: false })
  skills: MultiLanguageDTO;

  @Column({
    type: 'enum',
    enum: VacancyStatuses,
  })
  status: VacancyStatuses;

  @Column({
    type: 'enum',
    enum: VacancyTypes,
  })
  vacancy_type: VacancyTypes;

  @Column({
    type: 'enum',
    enum: VacancyCities,
  })
  vacancy_city: VacancyCities;

  @Column({
    type: 'enum',
    enum: VacancyExperienceTypes,
  })
  experience: VacancyExperienceTypes;

  @Column({
    type: 'enum',
    enum: VacancyEmploymentTypes,
  })
  employment: VacancyEmploymentTypes;

  @Column({
    type: 'enum',
    enum: VacancyWorkTypes,
  })
  work_type: VacancyWorkTypes;

  @Column({ nullable: false })
  min_salary: number;

  @Column({ nullable: false })
  max_salary: number;

  @OneToMany(
    () => VacancyReplyEntity,
    (vacancy_replies) => vacancy_replies.vacancy,
  )
  vacancy_replies: VacancyReplyEntity[];
}
