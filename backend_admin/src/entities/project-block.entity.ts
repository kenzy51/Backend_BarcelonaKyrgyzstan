import {
  Column,
  Entity,
  Index,
  JoinColumn,
  ManyToOne,
  OneToMany,
} from 'typeorm';
import { ProjectBlockNames } from '@shared/enums';
import { AbstractEntity } from '@shared/entities';
import { ApartmentEntity } from '@src/entities/apartment.entity';
import { ProjectEntity } from '@src/entities/project.entity';

@Entity({ name: 'project-block' })
export class ProjectBlockEntity extends AbstractEntity {
  @Column({
    type: 'enum',
    enum: ProjectBlockNames,
  })
  block_name: ProjectBlockNames;

  @Column({ type: 'text', array: true, nullable: false })
  images: string[];

  @OneToMany(() => ApartmentEntity, (apartment) => apartment.project_block)
  apartments: ApartmentEntity[];

  @ManyToOne(
    () => ProjectEntity,
    (project: ProjectEntity) => project.project_blocks,
    { eager: true, nullable: false, onDelete: 'CASCADE' },
  )
  @JoinColumn()
  @Index()
  project: ProjectEntity;
}
