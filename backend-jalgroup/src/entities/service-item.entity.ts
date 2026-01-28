import { Column, Entity, Index, JoinColumn, ManyToOne } from 'typeorm';
import { AbstractEntity } from '@shared/entities';
import {
  BannerEntity,
  CafeEntity,
  CampEntity,
  ChampionshipEntity,
  ClinicEntity,
  HotelEntity,
  MallEntity,
  MuseumEntity,
  SchoolEntity,
} from '@src/entities';
import { Exclude } from 'class-transformer';
import { ServiceItemTypes } from '@shared/enums';

@Entity({ name: 'service-item' })
export class ServiceItemEntity extends AbstractEntity {
  @Column({ type: 'jsonb', nullable: false })
  title: string;

  @Column({ type: 'jsonb', nullable: true })
  description: string;

  @Column({ type: 'jsonb', nullable: true })
  table: string;

  @Column({ type: 'jsonb', nullable: false })
  text: string;

  @Column({ type: 'jsonb', nullable: false })
  banners: BannerEntity;

  @Column({ type: 'text', array: true, nullable: true })
  images: string[];

  @Column({
    type: 'enum',
    enum: ServiceItemTypes,
    default: ServiceItemTypes.cafe,
  })
  service_item_type: ServiceItemTypes;

  @ManyToOne(() => CafeEntity, (cafe: CafeEntity) => cafe.service_items, {
    eager: true,
    nullable: true,
    onDelete: 'CASCADE',
  })
  @JoinColumn()
  @Index()
  @Exclude()
  cafe: CafeEntity;

  @ManyToOne(() => HotelEntity, (hotel: HotelEntity) => hotel.service_items, {
    eager: true,
    nullable: true,
    onDelete: 'CASCADE',
  })
  @JoinColumn()
  @Index()
  @Exclude()
  hotel: HotelEntity;

  @ManyToOne(() => MallEntity, (mall: MallEntity) => mall.service_items, {
    eager: true,
    nullable: true,
    onDelete: 'CASCADE',
  })
  @JoinColumn()
  @Index()
  @Exclude()
  mall: MallEntity;

  @ManyToOne(
    () => MuseumEntity,
    (museum: MuseumEntity) => museum.service_items,
    {
      eager: true,
      nullable: true,
      onDelete: 'CASCADE',
    },
  )
  @JoinColumn()
  @Index()
  @Exclude()
  museum: MuseumEntity;

  @ManyToOne(
    () => SchoolEntity,
    (school: SchoolEntity) => school.service_items,
    {
      eager: true,
      nullable: true,
      onDelete: 'CASCADE',
    },
  )
  @JoinColumn()
  @Index()
  @Exclude()
  school: SchoolEntity;

  @ManyToOne(() => CampEntity, (camp: CampEntity) => camp.service_items, {
    eager: true,
    nullable: true,
    onDelete: 'CASCADE',
  })
  @JoinColumn()
  @Index()
  @Exclude()
  camp: CampEntity;

  @ManyToOne(
    () => ClinicEntity,
    (clinic: ClinicEntity) => clinic.service_items,
    {
      eager: true,
      nullable: true,
      onDelete: 'CASCADE',
    },
  )
  @JoinColumn()
  @Index()
  @Exclude()
  clinic: ClinicEntity;

  @ManyToOne(
    () => ChampionshipEntity,
    (championship: ChampionshipEntity) => championship.service_items,
    {
      eager: true,
      nullable: true,
      onDelete: 'CASCADE',
    },
  )
  @JoinColumn()
  @Index()
  @Exclude()
  championship: ChampionshipEntity;
}
