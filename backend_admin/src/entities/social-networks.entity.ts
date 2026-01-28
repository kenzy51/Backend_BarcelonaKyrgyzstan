import { Column, Entity } from 'typeorm';
import { SNTypes, SocialNetworkTypes } from '@shared/enums';
import { IsUrl } from 'class-validator';
import { AbstractEntity } from '@shared/entities';

@Entity({ name: 'social-network' })
export class SocialNetworkEntity extends AbstractEntity {
  @Column({ nullable: false })
  title: string;

  @Column()
  @IsUrl()
  url: string;

  @Column({
    type: 'enum',
    enum: SocialNetworkTypes,
  })
  social_network_type: SocialNetworkTypes;

  @Column({
    type: 'enum',
    enum: SNTypes,
  })
  type: SNTypes;
}
