import {
  IsArray,
  IsDefined,
  IsEnum,
  IsNotEmpty,
  IsNotEmptyObject,
  IsNumber,
  IsObject,
  IsOptional,
  IsUrl,
  ValidateNested,
  ValidationArguments,
} from 'class-validator';
import { ApiProperty, PartialType } from '@nestjs/swagger';
import { ManagementsStatuses, ManagementTypes } from '@shared/enums';
import { PaginationQuery } from '@shared/dto';
import { ManagementEntity } from '@src/entities/management.entity';
import { Type } from 'class-transformer';
import { MultiLanguageDTO } from '@shared/entities';

export class CreateManagementsDto {
  @IsDefined()
  @IsNotEmptyObject()
  @IsObject()
  @ValidateNested()
  @Type(() => MultiLanguageDTO)
  @ApiProperty({
    example: {
      ru: 'Том',
      en: 'Tom',
      ky: 'Том',
    },
  })
  firstname: MultiLanguageDTO;

  @IsDefined()
  @IsNotEmptyObject()
  @IsObject()
  @ValidateNested()
  @Type(() => MultiLanguageDTO)
  @ApiProperty({
    example: {
      ru: 'Сэмпл',
      en: 'Sample',
      ky: 'Сэмпл',
    },
  })
  lastname: MultiLanguageDTO;

  @IsDefined()
  @IsNotEmptyObject()
  @IsObject()
  @ValidateNested()
  @Type(() => MultiLanguageDTO)
  @ApiProperty({
    example: {
      ru: 'Описание Руководителя 1',
      en: 'Manager description 1',
      ky: 'Руководитель описание 1',
    },
  })
  description: MultiLanguageDTO;

  @IsOptional()
  @IsEnum(ManagementTypes)
  @ApiProperty({ example: ManagementTypes.director })
  management_type?: ManagementTypes;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsUrl()
  @ApiProperty({ example: 'https://aws.com/s3/bucket=0b1feApbeTO' })
  photo: string;
}

export class UpdateManagementsDto extends PartialType(CreateManagementsDto) {}

export class ManagementsQuery extends PaginationQuery {
  @ApiProperty({ example: ManagementsStatuses.active })
  @IsEnum(ManagementsStatuses)
  @IsOptional()
  status?: ManagementsStatuses;

  @ApiProperty({ example: ManagementTypes.director })
  @IsEnum(ManagementTypes)
  @IsOptional()
  management_type?: ManagementTypes;
}

export class ListManagementsResponseDto {
  @IsArray()
  @ApiProperty()
  items: ManagementEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}

export class StatusManagementsDto {
  @IsArray()
  @ApiProperty()
  ids: number[];
}
