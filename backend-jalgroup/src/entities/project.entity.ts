import { Column, Entity, OneToMany } from 'typeorm';
import { ProjectStatuses } from '@shared/enums';
import { IsNotEmpty, IsUrl } from 'class-validator';
import { AbstractEntity } from '@shared/entities';
import { ProjectBlockEntity } from '@src/entities/project-block.entity';

@Entity({ name: 'project' })
export class ProjectEntity extends AbstractEntity {
  @Column({ type: 'jsonb', nullable: false })
  title: string;

  @Column({ type: 'jsonb', nullable: false })
  text: string;

  @Column({
    type: 'enum',
    enum: ProjectStatuses,
  })
  status: ProjectStatuses;

  @Column({ type: 'text', array: true, nullable: false })
  images: string[];

  @Column({ type: 'text', array: true, nullable: false })
  apartment_images: string[];

  @Column()
  @IsNotEmpty()
  @IsUrl()
  banner: string;

  @Column({ nullable: true })
  @IsUrl()
  video: string;

  @Column({ nullable: true })
  @IsUrl()
  preview_path?: string;

  @OneToMany(() => ProjectBlockEntity, (project_block) => project_block.project)
  project_blocks: ProjectBlockEntity[];
}
