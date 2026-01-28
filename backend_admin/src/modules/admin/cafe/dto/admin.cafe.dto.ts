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
import { CafeEntity } from '@src/entities/cafe.entity';
import { CafeTypes } from '@shared/enums';
import { Type } from 'class-transformer';
import { MultiLanguageDTO } from '@shared/entities';

export class CreateCafesDto {
  @IsDefined()
  @IsNotEmptyObject()
  @IsObject()
  @Type(() => MultiLanguageDTO)
  @ValidateNested()
  @ApiProperty({
    example: {
      ru: 'Заголовок Кафе 1',
      en: 'Cafe title 1',
      ky: 'Кафеси заголовок 1',
    },
  })
  title: MultiLanguageDTO;

  @IsDefined()
  @IsNotEmptyObject()
  @IsObject()
  @Type(() => MultiLanguageDTO)
  @ApiProperty({
    example: {
      ru: 'Текст Кафе 1',
      en: 'Cafe text 1',
      ky: 'Кафеси текст 1',
    },
  })
  text: MultiLanguageDTO;

  @IsDefined()
  @IsNotEmptyObject()
  @IsObject()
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
  @IsEnum(CafeTypes)
  @ApiProperty({ example: CafeTypes.bishkek })
  cafe_type: CafeTypes;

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
export class UpdateCafesDto extends PartialType(CreateCafesDto) {}

export class CafesQuery extends PaginationQuery {
  @ApiProperty({ example: CafeTypes.bishkek })
  @IsEnum(CafeTypes)
  @IsOptional()
  cafe_type?: CafeTypes;
}

export class ListCafesResponseDto {
  @IsArray()
  @ApiProperty()
  items: CafeEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}
