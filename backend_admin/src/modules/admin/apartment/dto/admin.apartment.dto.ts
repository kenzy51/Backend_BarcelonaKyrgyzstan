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
import { PaginationQuery } from '@shared/dto';
import { ApartmentEntity } from '@src/entities/apartment.entity';
import {
  ApartmentDecoration,
  ApartmentQuarter,
  ApartmentStatuses,
  ApartmentTypes,
} from '@shared/enums';
import { Type } from 'class-transformer';
import { MultiLanguageDTO } from '@shared/entities';
import { IsDecimal } from '@shared/validator';

export class CreateApartmentsDto {
  @IsDefined()
  @IsNotEmptyObject()
  @IsObject()
  @ValidateNested()
  @Type(() => MultiLanguageDTO)
  @ValidateNested()
  @ApiProperty({
    example: {
      ru: 'Заголовок Квартира 1',
      en: 'Apartment title 1',
      ky: 'Квартираси заголовок 1',
    },
  })
  title: MultiLanguageDTO;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsArray()
  @ApiProperty({ example: ['https://aws.com/s3/bucket=0b1feApbeTO'] })
  images: string[];

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsDecimal({ message: 'Invalid decimal number' })
  @ApiProperty()
  area: number;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsDecimal({ message: 'Invalid decimal number' })
  @ApiProperty()
  ceiling_heights: number;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsNumber()
  @ApiProperty()
  apartment_amount: number;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsNumber()
  @ApiProperty()
  floor: number;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsNumber()
  @ApiProperty()
  year_completion: number;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsUrl()
  @ApiProperty({ example: 'https://aws.com/s3/bucket=0b1feApbeTO' })
  plan: string;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsNumber()
  @ApiProperty({ example: 1 })
  projectBlockId: number;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsEnum(ApartmentTypes)
  @ApiProperty({ example: ApartmentTypes.apartment })
  type: ApartmentTypes;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsEnum(ApartmentQuarter)
  @ApiProperty({ example: ApartmentQuarter.III })
  quarter_completion: ApartmentQuarter;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsEnum(ApartmentDecoration)
  @ApiProperty({ example: ApartmentDecoration.white_box })
  decoration: ApartmentDecoration;
}

export class UpdateApartmentsDto extends PartialType(CreateApartmentsDto) {}

export class ApartmentsQuery extends PaginationQuery {
  @ApiProperty({ example: ApartmentStatuses.active, required: true })
  @IsEnum(ApartmentStatuses)
  @IsOptional()
  status?: ApartmentStatuses;

  @ApiProperty({ required: false })
  @IsEnum(ApartmentTypes)
  @IsOptional()
  type?: ApartmentTypes;

  @ApiProperty({ required: false })
  @IsEnum(ApartmentQuarter)
  @IsOptional()
  quarter_completion?: ApartmentQuarter;

  @ApiProperty({ example: ApartmentDecoration.white_box, required: false })
  @IsEnum(ApartmentDecoration)
  @IsOptional()
  decoration?: ApartmentDecoration;
}

export class ListApartmentsResponseDto {
  @IsArray()
  @ApiProperty()
  items: ApartmentEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}

export class StatusApartmentsDto {
  @IsArray()
  @ApiProperty()
  ids: number[];
}
