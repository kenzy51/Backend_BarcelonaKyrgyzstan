import {
  BeforeInsert,
  Column,
  Entity,
  getRepository,
  OneToMany,
} from 'typeorm';
import { ProjectStatuses, ProjectTypes } from '@shared/enums';
import { IsNotEmpty, IsNumber, ValidationArguments } from 'class-validator';
import { AbstractEntity, MultiLanguageDTO } from '@shared/entities';
import { ProjectBlockEntity } from '@src/entities';
import { VideoDTO } from '@modules/admin/video/dto';
import { BannerDTO } from '@modules/admin/banner/dto';

@Entity({ name: 'project' })
export class ProjectEntity extends AbstractEntity {
  @Column({ type: 'jsonb', nullable: false })
  title: MultiLanguageDTO;

  @Column({ type: 'jsonb', nullable: false })
  text: MultiLanguageDTO;

  @Column({
    type: 'enum',
    enum: ProjectStatuses,
  })
  status: ProjectStatuses;

  @Column({
    type: 'enum',
    enum: ProjectTypes,
  })
  type: ProjectTypes;

  @Column()
  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsNumber()
  floor_amount: number;

  @Column({ type: 'text', array: true, nullable: false })
  images: string[];

  @Column({ type: 'text', array: true, nullable: false })
  apartment_images: string[];

  @Column({ type: 'jsonb', nullable: false })
  banners: BannerDTO;

  @Column({ type: 'jsonb', nullable: true })
  videos: VideoDTO;

  @OneToMany(() => ProjectBlockEntity, (project_block) => project_block.project)
  project_blocks: ProjectBlockEntity[];

  @BeforeInsert()
  async checkTitleUniqueness() {
    const yourEntityRepository = getRepository(ProjectEntity);
    const existingEntity = await yourEntityRepository.findOneBy({
      title: { ru: this.title.ru },
    });

    if (existingEntity) {
      throw new Error('Title is not unique');
    }
  }
}
