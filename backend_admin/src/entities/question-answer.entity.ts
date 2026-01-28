import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { AbstractEntity, MultiLanguageDTO } from '@shared/entities';
import { InfoPageEntity } from '@src/entities/info-page.entity';

@Entity({ name: 'question-answer' })
export class QuestionAnswerEntity extends AbstractEntity {
  @Column({ type: 'jsonb', nullable: false })
  question: MultiLanguageDTO;

  @Column({ type: 'jsonb', nullable: false })
  answer: MultiLanguageDTO;

  @ManyToOne(
    () => InfoPageEntity,
    (info_page: InfoPageEntity) => info_page.question_answers,
    {
      nullable: false,
    },
  )
  @JoinColumn()
  @Index()
  info_page: InfoPageEntity;
}
