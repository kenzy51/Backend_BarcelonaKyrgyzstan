import {
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsString,
  IsUrl,
  ValidateNested,
  ValidationArguments,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import {
  FundersStatuses,
  ManagementsStatuses,
  ProductsStatuses,
  TrainersStatuses,
} from '@shared/enums';
import { MultiLanguageDTO } from '@shared/entities';
import { Type } from 'class-transformer';

export class BannerExpDto {
  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsNumber()
  @ApiProperty()
  ruId: number;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsNumber()
  @ApiProperty()
  enId: number;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsNumber()
  @ApiProperty()
  kyId: number;
}

export class VideoExpDto {
  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsNumber()
  @ApiProperty()
  ruId: number;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsNumber()
  @ApiProperty()
  enId: number;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsNumber()
  @ApiProperty()
  kyId: number;
}

export class TrainersStatusesDto {
  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsEnum(TrainersStatuses)
  @ApiProperty({ example: TrainersStatuses.archieved })
  status: TrainersStatuses;
}

export class ProductsStatusesDto {
  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsEnum(ProductsStatuses)
  @ApiProperty({ example: ProductsStatuses.archieved })
  status: ProductsStatuses;
}

export class FundersStatusesDto {
  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsEnum(FundersStatuses)
  @ApiProperty({ example: FundersStatuses.archieved })
  status: FundersStatuses;
}

export class ManagementsStatusesDto {
  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsEnum(ManagementsStatuses)
  @ApiProperty({ example: ManagementsStatuses.archieved })
  status: ManagementsStatuses;
}

export class ResourcesDto {
  @Type(() => MultiLanguageDTO)
  @ValidateNested()
  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @ApiProperty({
    example: {
      ru: 'Заголовок 1',
      en: 'Title 1',
      ky: 'Заголовок 1',
    },
  })
  title: MultiLanguageDTO;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @ValidateNested()
  @Type(() => MultiLanguageDTO)
  @ApiProperty({
    example: {
      ru: 'Текст 1',
      en: 'Text 1',
      ky: 'Текст 1',
    },
  })
  text: MultiLanguageDTO;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsUrl()
  @ApiProperty()
  btn_link: string;
}
export class PhoneNumberDto {
  @IsString()
  @ApiProperty({ example: '+996555112233' })
  phoneNumber: string;
}
