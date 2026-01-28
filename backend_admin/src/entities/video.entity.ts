import { Column, Entity } from 'typeorm';
import { IsNotEmpty, IsUrl, ValidationArguments } from 'class-validator';
import { AbstractEntity } from '@shared/entities';

@Entity({ name: 'video' })
export class VideoEntity extends AbstractEntity {
  @Column()
  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsUrl()
  video: string;

  @Column({ nullable: true })
  @IsUrl()
  preview_path?: string;
}
