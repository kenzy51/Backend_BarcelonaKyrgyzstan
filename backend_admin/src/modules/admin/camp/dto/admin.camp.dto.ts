import {
  IsArray,
  IsDefined,
  IsEnum,
  IsNotEmpty,
  IsNotEmptyObject,
  IsNumber,
  IsObject,
  IsOptional,
  ValidateIf,
  ValidateNested,
  ValidationArguments,
} from 'class-validator';
import { ApiProperty, PartialType } from '@nestjs/swagger';
import { BannerExpDto, PaginationQuery, VideoExpDto } from '@shared/dto';
import { CampEntity } from '@src/entities/camp.entity';
import { CampTypes } from '@shared/enums';
import { Type } from 'class-transformer';
import { MultiLanguageDTO } from '@shared/entities';

export class CreateCampsDto {
  @IsDefined()
  @IsNotEmptyObject()
  @IsObject()
  @ValidateNested()
  @Type(() => MultiLanguageDTO)
  @ApiProperty({
    example: {
      ru: 'Заголовок Отеля 1',
      en: 'Camp title 1',
      ky: 'Отель заголовок 1',
    },
  })
  title: MultiLanguageDTO;

  @IsDefined()
  @IsNotEmptyObject()
  @IsObject()
  @ValidateNested()
  @Type(() => MultiLanguageDTO)
  @ApiProperty({
    example: {
      ru: 'Текст Отеля 1',
      en: 'Camp text 1',
      ky: 'Отель текст 1',
    },
  })
  text: MultiLanguageDTO;

  @IsDefined()
  @IsNotEmptyObject()
  @IsObject()
  @ValidateNested()
  @Type(() => BannerExpDto)
  @ApiProperty({
    example: {
      ruId: 1,
      enId: 2,
      kyId: 3,
    },
  })
  banners: BannerExpDto;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsEnum(CampTypes)
  @ApiProperty({ example: CampTypes.bishkek })
  camp_type: CampTypes;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsArray()
  @ApiProperty({ example: ['https://aws.com/s3/bucket=0b1feApbeTO'] })
  images: string[];

  @IsOptional()
  @ValidateIf((_, value) => value !== undefined)
  @IsNotEmptyObject()
  @IsObject()
  @ValidateNested()
  @Type(() => VideoExpDto)
  @ApiProperty({
    example: {
      ruId: 1,
      enId: 2,
      kyId: 3,
    },
  })
  videos: VideoExpDto;

  @IsDefined()
  @IsOptional()
  @IsArray()
  @ApiProperty()
  service_items_ids: number[];
}

export class UpdateCampsDto extends PartialType(CreateCampsDto) {}

export class CampsQuery extends PaginationQuery {
  @ApiProperty({ example: CampTypes.bishkek })
  @IsEnum(CampTypes)
  @IsOptional()
  camp_type?: CampTypes;
}

export class ListCampsResponseDto {
  @IsArray()
  @ApiProperty()
  items: CampEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}
