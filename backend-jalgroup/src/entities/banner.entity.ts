import { Column, Entity } from 'typeorm';
import { IsNotEmpty, IsUrl } from 'class-validator';
import { AbstractEntity } from '@shared/entities';
import { BannerTypes } from '@shared/enums';

@Entity({ name: 'banner' })
export class BannerEntity extends AbstractEntity {
  @Column({ nullable: false })
  title: string;

  @Column({ nullable: false })
  description: string;

  @Column()
  @IsNotEmpty()
  @IsUrl()
  banner: string;

  @Column({ nullable: false })
  @IsUrl()
  link: string;

  @Column({
    type: 'enum',
    enum: BannerTypes,
  })
  banner_type: BannerTypes;
}
