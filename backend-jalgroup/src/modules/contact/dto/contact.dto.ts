import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsNotEmpty } from 'class-validator';
import { ContactEnum } from '@shared/enums';

export class ContactTypeParamsDTO {
  @IsNotEmpty()
  @IsEnum(ContactEnum)
  @ApiProperty({
    enum: ContactEnum,
    required: true,
    example: ContactEnum.academy,
  })
  type: ContactEnum;
}

export class ContactSiteDto {
  title: string;

  url: string;
}
