import {
  BeforeInsert,
  Column,
  Entity,
  getRepository,
  OneToMany,
} from 'typeorm';
import { InfoPageTypes, InfoPageViewTypes } from '@shared/enums';
import { AbstractEntity, MultiLanguageDTO } from '@shared/entities';
import { QuestionAnswerEntity } from '@src/entities/question-answer.entity';

@Entity({ name: 'info-page' })
export class InfoPageEntity extends AbstractEntity {
  @Column({ type: 'jsonb', nullable: false })
  title: MultiLanguageDTO;

  @Column({ type: 'jsonb', nullable: false })
  text: MultiLanguageDTO;

  @Column({
    type: 'enum',
    enum: InfoPageTypes,
  })
  info_page_type: InfoPageTypes;

  @Column({
    type: 'enum',
    enum: InfoPageViewTypes,
    default: InfoPageViewTypes.barca_experience,
  })
  view_type: InfoPageViewTypes;

  @Column({ type: 'text', array: true, nullable: true })
  images: string[];

  @OneToMany(
    () => QuestionAnswerEntity,
    (questionAnswer) => questionAnswer.info_page,
    { nullable: true, eager: true, onDelete: 'CASCADE' },
  )
  question_answers: QuestionAnswerEntity[];

  @BeforeInsert()
  async checkTitleUniqueness() {
    const yourEntityRepository = getRepository(InfoPageEntity);
    const existingEntity = await yourEntityRepository.findOneBy({
      title: { ru: this.title.ru },
    });

    if (existingEntity) {
      throw new Error('Title is not unique');
    }
  }
}
