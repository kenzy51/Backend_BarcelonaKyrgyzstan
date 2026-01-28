import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { AbstractEntity } from '@shared/entities';
import {
  IsNotEmpty,
  IsOptional,
  IsUrl,
  ValidationArguments,
} from 'class-validator';
import { VacancyEntity } from '@src/entities/vacancy.entity';
import { VacancyReplyStatuses, VacancyTypes } from '@shared/enums';

@Entity({ name: 'vacancy-reply' })
export class VacancyReplyEntity extends AbstractEntity {
  @Column({ nullable: true })
  @IsOptional()
  name: string;

  @Column({ nullable: false })
  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  email: string;

  @Column({ nullable: false })
  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsUrl()
  cv: string;

  @Column({ nullable: true })
  @IsOptional()
  coverLetter: string;

  @Column({ nullable: false })
  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  phone: string;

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
