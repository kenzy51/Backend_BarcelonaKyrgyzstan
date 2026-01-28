import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { AbstractEntity } from '@shared/entities';
import { InfoPageEntity } from '@src/entities/info-page.entity';

@Entity({ name: 'question-answer' })
export class QuestionAnswerEntity extends AbstractEntity {
  @Column({ nullable: false, type: 'jsonb' })
  question: string;

  @Column({ nullable: false, type: 'jsonb' })
  answer: string;

  @ManyToOne(
    () => InfoPageEntity,
    (info_page: InfoPageEntity) => info_page.question_answers,
  )
  @JoinColumn()
  @Index()
  info_page: InfoPageEntity;
}
