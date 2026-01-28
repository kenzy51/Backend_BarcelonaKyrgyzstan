import {
  IsArray,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  IsUrl,
  ValidationArguments,
} from 'class-validator';
import { ApiProperty, PartialType } from '@nestjs/swagger';
import { PaginationQuery } from '@shared/dto';
import { BannerEntity } from '@src/entities/banner.entity';
import { BannerTypes } from '@shared/enums';

export class CreateBannersDto {
  @IsOptional()
  @IsString()
  @ApiProperty({ example: 'title' })
  title: string;

  @IsString()
  @IsOptional()
  @ApiProperty({ example: 'description' })
  description: string;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsEnum(BannerTypes)
  @ApiProperty({ example: BannerTypes.news })
  banner_type: BannerTypes;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsUrl()
  @ApiProperty({ example: 'https://aws.com/s3/bucket=0b1feApbeTO' })
  banner: string;

  @IsOptional()
  @IsUrl()
  @ApiProperty({ example: 'https://aws.com/s3/bucket=0b1feApbeTO' })
  link: string;
}

export class UpdateBannersDto extends PartialType(CreateBannersDto) {}

export class BannersQuery extends PaginationQuery {
  @IsEnum(BannerTypes)
  @ApiProperty({ example: BannerTypes.news })
  @IsOptional()
  banner_type?: BannerTypes;
}

export class ListBannersResponseDto {
  @IsArray()
  @ApiProperty()
  items: BannerEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}

export class StatusBannersDto {
  @IsArray()
  @ApiProperty()
  ids: number[];
}

export class BannerDTO {
  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  en: BannerEntity;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  ru: BannerEntity;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  ky: BannerEntity;
}
