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
import { MuseumEntity } from '@src/entities/museum.entity';
import { MuseumTypes } from '@shared/enums';
import { MultiLanguageDTO } from '@shared/entities';
import { Type } from 'class-transformer';
export class CreateMuseumsDto {
  @IsDefined()
  @IsNotEmptyObject()
  @IsObject()
  @ValidateNested()
  @Type(() => MultiLanguageDTO)
  @ApiProperty({
    example: {
      ru: 'Заголовок Музея 1',
      en: 'Museum title 1',
      ky: 'Музей заголовок 1',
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
      ru: 'Текст Музея 1',
      en: 'Museum text 1',
      ky: 'Музей текст 1',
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
  @IsEnum(MuseumTypes)
  @ApiProperty({ example: MuseumTypes.bishkek })
  museum_type: MuseumTypes;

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

export class UpdateMuseumsDto extends PartialType(CreateMuseumsDto) {}

export class MuseumsQuery extends PaginationQuery {
  @ApiProperty({ example: MuseumTypes.bishkek })
  @IsEnum(MuseumTypes)
  @IsOptional()
  museum_type?: MuseumTypes;
}

export class ListMuseumsResponseDto {
  @IsArray()
  @ApiProperty()
  items: MuseumEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}
