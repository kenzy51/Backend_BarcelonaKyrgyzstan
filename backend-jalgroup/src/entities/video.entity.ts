import { Column, Entity } from 'typeorm';
import { IsNotEmpty, IsUrl } from 'class-validator';
import { AbstractEntity } from '@shared/entities';

@Entity({ name: 'video' })
export class VideoEntity extends AbstractEntity {
  @Column()
  @IsNotEmpty()
  @IsUrl()
  video: string;

  @Column({ nullable: true })
  @IsUrl()
  preview_path?: string;
}
