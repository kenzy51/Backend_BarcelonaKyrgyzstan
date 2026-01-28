import { Column, Entity, OneToMany } from 'typeorm';
import { InfoPageTypes, InfoPageViewTypes } from '@shared/enums';
import { AbstractEntity } from '@shared/entities';
import { QuestionAnswerEntity } from '@src/entities/question-answer.entity';

@Entity({ name: 'info-page' })
export class InfoPageEntity extends AbstractEntity {
  @Column({ type: 'jsonb', nullable: false })
  title: string;

  @Column({ type: 'jsonb', nullable: false })
  text: string;

  @Column({
    type: 'enum',
    enum: InfoPageTypes,
  })
  info_page_type: InfoPageTypes;

  @Column({ type: 'text', array: true, nullable: false })
  images: string[];

  @Column({
    type: 'enum',
    enum: InfoPageViewTypes,
    default: InfoPageViewTypes.barca_experience,
  })
  view_type: InfoPageViewTypes;

  @OneToMany(
    () => QuestionAnswerEntity,
    (questionAnswer) => questionAnswer.info_page,
    {
      eager: true,
      nullable: true,
      onDelete: 'CASCADE',
    },
  )
  question_answers: QuestionAnswerEntity[];
}
