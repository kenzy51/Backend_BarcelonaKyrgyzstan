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
import { FundersStatuses, FunderTypes } from '@shared/enums';
import { PaginationQuery } from '@shared/dto';
import { FunderEntity } from '@src/entities/funder.entity';
import { Type } from 'class-transformer';
import { MultiLanguageDTO } from '@shared/entities';

export class CreateFundersDto {
  @IsDefined()
  @IsNotEmptyObject()
  @IsObject()
  @ValidateNested()
  @Type(() => MultiLanguageDTO)
  @ApiProperty({
    example: {
      ru: 'Заголовок Спонсора 1',
      en: 'Funder name 1',
      ky: 'Спонсор заголовок 1',
    },
  })
  name: MultiLanguageDTO;

  @IsDefined()
  @IsNotEmptyObject()
  @IsObject()
  @ValidateNested()
  @Type(() => MultiLanguageDTO)
  @ApiProperty({
    example: {
      ru: 'Описание Спонсора 1',
      en: 'Funder description 1',
      ky: 'Спонсор описание 1',
    },
  })
  description: MultiLanguageDTO;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsEnum(FunderTypes)
  @ApiProperty({ example: FunderTypes.barca_experience })
  funder_type: FunderTypes;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsUrl()
  @ApiProperty({ example: 'https://aws.com/s3/bucket=0b1feApbeTO' })
  photo: string;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsUrl()
  @ApiProperty({ example: 'https://www.nike.com' })
  url: string;
}

export class UpdateFundersDto extends PartialType(CreateFundersDto) {}

export class FundersQuery extends PaginationQuery {
  @ApiProperty({ example: FundersStatuses.active })
  @IsEnum(FundersStatuses)
  @IsOptional()
  status?: FundersStatuses;

  @ApiProperty({ example: FunderTypes.barca_experience })
  @IsEnum(FunderTypes)
  @IsOptional()
  funder_type?: FunderTypes;
}

export class ListFundersResponseDto {
  @IsArray()
  @ApiProperty()
  items: FunderEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}

export class StatusFundersDto {
  @IsArray()
  @ApiProperty()
  ids: number[];
}
