import { Column, Entity, OneToMany } from 'typeorm';
import { SchoolTypes } from '@shared/enums';
import { AbstractEntity } from '@shared/entities';
import { SchoolManagementEntity } from '@src/entities/school-management.entity';
import { ServiceItemEntity } from '@src/entities/service-item.entity';
import { BannerEntity } from '@src/entities/banner.entity';
import { VideoEntity } from '@src/entities/video.entity';

@Entity({ name: 'school' })
export class SchoolEntity extends AbstractEntity {
  @Column({ type: 'jsonb', unique: true })
  title: string;

  @Column({ type: 'jsonb', nullable: false })
  text: string;

  @Column({
    type: 'enum',
    enum: SchoolTypes,
  })
  school_type: SchoolTypes;

  @Column({ type: 'text', array: true, nullable: false })
  images: string[];

  @Column({ type: 'jsonb', nullable: false })
  banners: BannerEntity;

  @Column({ type: 'jsonb', nullable: true })
  videos: VideoEntity;

  @OneToMany(() => ServiceItemEntity, (serviceItem) => serviceItem.school)
  service_items: ServiceItemEntity[];

  @OneToMany(() => SchoolManagementEntity, (managements) => managements.school)
  managements: SchoolManagementEntity[];
}
