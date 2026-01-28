import { Column, Entity } from 'typeorm';
import { AbstractEntity, MultiLanguageDTO } from '@shared/entities';
import { IsEmail, IsEnum } from 'class-validator';
import { ContactSiteDto } from '@src/modules/admin/contact/dto/contact.dto';
import { ContactEnum } from '@shared/enums';
import { PhoneNumberDto } from '@shared/dto';

@Entity({ name: 'contact' })
export class ContactEntity extends AbstractEntity {
  @Column({ type: 'jsonb', nullable: false })
  title: MultiLanguageDTO;

  @Column({ type: 'jsonb', nullable: false })
  adreses: MultiLanguageDTO;

  @Column({ type: 'jsonb', nullable: false })
  workingHours: MultiLanguageDTO[];

  @Column({ type: 'jsonb', nullable: false, default: [] })
  phone: PhoneNumberDto[];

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
  note: MultiLanguageDTO;
}
