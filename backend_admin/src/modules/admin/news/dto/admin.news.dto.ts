import {
  IsArray,
  IsDateString,
  IsDefined,
  IsEnum,
  IsNotEmpty,
  IsNotEmptyObject,
  IsNumber,
  IsObject,
  IsOptional,
  IsString,
  ValidateIf,
  ValidateNested,
  ValidationArguments,
} from 'class-validator';
import { ApiProperty, PartialType } from '@nestjs/swagger';
import { NewsColors, NewsStatuses, NewsTypes } from '@shared/enums';
import { NewsEntity } from '@src/entities';
import { BannerExpDto, PaginationQuery, VideoExpDto } from '@shared/dto';
import { MultiLanguageDTO } from '@shared/entities';
import { Type } from 'class-transformer';

export class CreateNewsDto {
  @IsDefined()
  @IsNotEmptyObject()
  @IsObject()
  @ValidateNested()
  @Type(() => MultiLanguageDTO)
  @ApiProperty({
    example: {
      ru: 'Заголовок Новости 1',
      en: 'News title 1',
      ky: 'Новости заголовок 1',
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
      ru: 'Описание Новости 1',
      en: 'News description 1',
      ky: 'Новость описание 1',
    },
  })
  description: MultiLanguageDTO;

  @IsDefined()
  @IsNotEmptyObject()
  @IsObject()
  @ValidateNested()
  @Type(() => MultiLanguageDTO)
  @ApiProperty({
    example: {
      ru: 'Текст Новости 1',
      en: 'News text 1',
      ky: 'Новости текст 1',
    },
  })
  text: MultiLanguageDTO;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsEnum(NewsColors)
  @ApiProperty({ example: NewsColors.light })
  color: NewsColors;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsEnum(NewsTypes)
  @ApiProperty({ example: NewsTypes.bishkek })
  news_type: NewsTypes;

  @IsOptional()
  @IsDateString()
  @ApiProperty({ example: '2024-05-14' })
  newsDate?: string;

  @IsOptional()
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

  @IsOptional()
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
}

export class UpdateNewsDto extends PartialType(CreateNewsDto) {}

export class NewsQuery extends PaginationQuery {
  @ApiProperty({ example: NewsStatuses.active })
  @IsEnum(NewsStatuses)
  @IsOptional()
  status?: NewsStatuses;

  @ApiProperty({ example: NewsTypes.bishkek })
  @IsEnum(NewsTypes)
  @IsOptional()
  news_type?: NewsTypes;

  @ApiProperty()
  @IsString()
  @IsOptional()
  title?: string;
}

export class ListNewsResponseDto {
  @IsArray()
  @ApiProperty()
  items: NewsEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}

export class StatusNewsDto {
  @IsArray()
  @ApiProperty()
  ids: string[];
}
