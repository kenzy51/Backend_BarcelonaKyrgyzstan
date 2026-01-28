import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import {
  ApartmentDecoration,
  ApartmentQuarter,
  ApartmentStatuses,
  ApartmentTypes,
} from '@shared/enums';
import { IsNotEmpty, IsNumber, IsUrl } from 'class-validator';
import { AbstractEntity } from '@shared/entities';
import { ProjectBlockEntity } from '@src/entities/project-block.entity';
import { IsDecimal } from '@shared/validator';

@Entity({ name: 'apartment' })
export class ApartmentEntity extends AbstractEntity {
  @Column({ nullable: false })
  title: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  @IsNotEmpty()
  @IsDecimal()
  area: number;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  @IsNotEmpty()
  @IsDecimal()
  ceiling_heights: number;

  @Column()
  @IsNotEmpty()
  @IsNumber()
  apartment_amount: number;

  @Column()
  @IsNotEmpty()
  @IsNumber()
  floor: number;

  @Column()
  @IsNumber()
  @IsNotEmpty()
  year_completion: number;

  @Column({ type: 'text', array: true, nullable: false })
  images: string[];

  @Column({ nullable: false })
  @IsUrl()
  plan: string;

  @Column({
    type: 'enum',
    enum: ApartmentStatuses,
  })
  status: ApartmentStatuses;

  @Column({
    type: 'enum',
    enum: ApartmentTypes,
  })
  type: ApartmentTypes;

  @Column({
    type: 'enum',
    enum: ApartmentQuarter,
  })
  quarter_completion: ApartmentQuarter;

  @Column({
    type: 'enum',
    enum: ApartmentDecoration,
  })
  decoration: ApartmentDecoration;

  @ManyToOne(
    () => ProjectBlockEntity,
    (project_block: ProjectBlockEntity) => project_block.apartments,
    { eager: true, nullable: false, onDelete: 'CASCADE' },
  )
  @JoinColumn()
  @Index()
  project_block: ProjectBlockEntity;
}
