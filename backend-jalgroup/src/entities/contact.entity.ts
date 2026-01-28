import { Column, Entity } from 'typeorm';
import { AbstractEntity } from '@shared/entities';
import { IsEmail, IsEnum, IsPhoneNumber } from 'class-validator';
import { ContactEnum } from '@shared/enums';
import { ContactSiteDto } from '@src/modules/contact/dto/contact.dto';

@Entity({ name: 'contact' })
export class ContactEntity extends AbstractEntity {
  @Column({ type: 'jsonb', nullable: false })
  title: string;

  @Column({ type: 'jsonb', nullable: false })
  adreses: string;

  @Column({ type: 'jsonb', nullable: false })
  workingHours: string[];

  @IsPhoneNumber()
  @Column({ nullable: true })
  phone: string;

  @Column({ enum: ContactEnum })
  @IsEnum(ContactEnum)
  type: ContactEnum;

  @IsEmail()
  @Column({ nullable: true })
  email: string;

  @Column({ nullable: true })
  fax: string;

  @Column({ nullable: true, type: 'jsonb' })
  site: ContactSiteDto;

  @Column({ nullable: true, type: 'jsonb' })
  note: string;
}
