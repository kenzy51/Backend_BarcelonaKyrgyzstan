import {
  BeforeInsert,
  Column,
  Entity,
  getRepository,
  OneToMany,
} from 'typeorm';
import { AbstractEntity, MultiLanguageDTO } from '@shared/entities';
import { VideoDTO } from '@modules/admin/video/dto';
import { ServiceItemEntity } from '@src/entities/service-item.entity';

@Entity({ name: 'championship' })
export class ChampionshipEntity extends AbstractEntity {
  @Column({ type: 'jsonb', nullable: false })
  title: MultiLanguageDTO;

  @Column({ type: 'jsonb', nullable: false })
  text: MultiLanguageDTO;

  @Column({ type: 'jsonb', nullable: true })
  videos: VideoDTO;

  @OneToMany(
    () => ServiceItemEntity,
    (serviceItem) => serviceItem.championship,
    { nullable: false },
  )
  service_items: ServiceItemEntity[];

  @BeforeInsert()
  async checkTitleUniqueness() {
    const yourEntityRepository = getRepository(ChampionshipEntity);
    const existingEntity = await yourEntityRepository.findOneBy({
      title: { ru: this.title.ru },
    });

    if (existingEntity) {
      throw new Error('Title is not unique');
    }
  }
}
