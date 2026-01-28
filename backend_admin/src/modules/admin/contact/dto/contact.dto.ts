import { ApiProperty, PartialType } from '@nestjs/swagger';
import { MultiLanguageDTO } from '@shared/entities';
import {
  ArrayMinSize,
  IsArray,
  IsDefined,
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsNotEmptyObject,
  IsNumberString,
  IsObject,
  IsOptional,
  IsUrl,
  ValidateNested,
  ValidationArguments,
} from 'class-validator';
import { Column } from 'typeorm';
import { Type } from 'class-transformer';
import { ContactEnum } from '@shared/enums';
import { PaginationQuery, PhoneNumberDto } from '@shared/dto';

export class ContactSiteDto {
  @IsDefined()
  @IsNotEmptyObject()
  @IsObject()
  @ValidateNested()
  @Type(() => MultiLanguageDTO)
  @ApiProperty({ nullable: false, type: MultiLanguageDTO })
  title: MultiLanguageDTO;

  @IsUrl()
  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @ApiProperty({ nullable: false, type: String })
  url: string;
}

export class CreateContactDTO {
  @IsDefined()
  @IsNotEmptyObject()
  @IsObject()
  @ValidateNested()
  @Type(() => MultiLanguageDTO)
  @ApiProperty({ example: { ru: 'Русский', en: 'English', ky: 'Кыргызча' } })
  title: MultiLanguageDTO;

  @IsDefined()
  @IsNotEmptyObject()
  @IsObject()
  @ValidateNested()
  @Type(() => MultiLanguageDTO)
  @ApiProperty({ example: { ru: 'Русский', en: 'English', ky: 'Кыргызча' } })
  adreses: MultiLanguageDTO;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsEnum(ContactEnum)
  @ApiProperty()
  @ApiProperty({
    required: true,
    enum: ContactEnum,
    example: ContactEnum.academy,
  })
  type: ContactEnum;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @ValidateNested({ each: true })
  @Type(() => MultiLanguageDTO)
  @IsArray()
  @ApiProperty({
    nullable: false,
    type: [MultiLanguageDTO],
    example: [{ ru: 'Русский', en: 'English', ky: 'Кыргызча' }],
  })
  workingHours: MultiLanguageDTO[];

  @IsDefined()
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => PhoneNumberDto)
  @ApiProperty({ type: [PhoneNumberDto] })
  phone: PhoneNumberDto[];

  @IsEmail()
  @IsOptional()
  @ApiProperty({ nullable: true, required: false, example: 'test@gmail.com' })
  email: string;

  @Column({ nullable: true })
  @IsOptional()
  @ApiProperty()
  @ApiProperty({ nullable: true, required: false, example: '11111111' })
  fax: string;

  @IsOptional()
  @IsNotEmptyObject()
  @IsObject()
  @ValidateNested()
  @Type(() => ContactSiteDto)
  @ApiProperty({
    nullable: true,
    required: false,
    example: {
      title: { ru: 'Русский', en: 'English', ky: 'Кыргызча' },
      url: 'https://academy.barcelona.kg',
    },
  })
  site: ContactSiteDto;

  @IsOptional()
  @IsDefined()
  @IsObject()
  @ValidateNested()
  @Type(() => MultiLanguageDTO)
  @ApiProperty({
    nullable: true,
    required: false,
    example: { ru: 'Русский', en: 'English', ky: 'Кыргызча' },
  })
  note: MultiLanguageDTO;
}

export class UpdateContactDTO extends PartialType(CreateContactDTO) {}

export class ContactIdParamsDTO {
  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsNumberString()
  @ApiProperty({ type: String, required: true, example: '1' })
  id: string;
}

export class ContactTypeParamsDTO extends PaginationQuery {
  @ApiProperty({
    required: false,
    enum: ContactEnum,
  })
  @IsEnum(ContactEnum)
  @IsOptional()
  type: ContactEnum;
}
