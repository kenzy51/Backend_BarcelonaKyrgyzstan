import { BeforeInsert, Column, Entity, getRepository } from 'typeorm';
import { KindergartenTypes } from '@shared/enums';
import { AbstractEntity, MultiLanguageDTO } from '@shared/entities';
import { VideoDTO } from '@modules/admin/video/dto';
import { BannerDTO } from '@modules/admin/banner/dto';

@Entity({ name: 'kindergarten' })
export class KindergartenEntity extends AbstractEntity {
  @Column({ type: 'jsonb', nullable: false })
  title: MultiLanguageDTO;

  @Column({ type: 'jsonb', nullable: false })
  text: MultiLanguageDTO;

  @Column({
    type: 'enum',
    enum: KindergartenTypes,
  })
  kindergarten_type: KindergartenTypes;

  @Column({ type: 'text', array: true, nullable: false })
  images: string[];

  @Column({ type: 'jsonb', nullable: false })
  banners: BannerDTO;

  @Column({ type: 'jsonb', nullable: true })
  videos: VideoDTO;

  @BeforeInsert()
  async checkTitleUniqueness() {
    const yourEntityRepository = getRepository(KindergartenEntity);
    const existingEntity = await yourEntityRepository.findOneBy({
      title: { ru: this.title.ru },
    });

    if (existingEntity) {
      throw new Error('Title is not unique');
    }
  }
}
