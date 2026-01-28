import { Column, Entity } from 'typeorm';
import {
  IsNotEmpty,
  IsOptional,
  IsUrl,
  ValidationArguments,
} from 'class-validator';
import { AbstractEntity } from '@shared/entities';
import { BannerTypes } from '@shared/enums';

@Entity({ name: 'banner' })
export class BannerEntity extends AbstractEntity {
  @Column({ nullable: true })
  title: string;

  @Column({ nullable: true })
  description: string;

  @Column()
  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsUrl()
  banner: string;

  @Column({ nullable: true })
  @IsOptional()
  @IsUrl()
  link: string;

  @Column({
    type: 'enum',
    enum: BannerTypes,
  })
  banner_type: BannerTypes;
}
