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
import { KindergartenEntity } from '@src/entities/kindergarten.entity';
import { KindergartenTypes } from '@shared/enums';
import { Type } from 'class-transformer';
import { MultiLanguageDTO } from '@shared/entities';

export class CreateKindergartensDto {
  @IsDefined()
  @IsNotEmptyObject()
  @IsObject()
  @ValidateNested()
  @Type(() => MultiLanguageDTO)
  @ApiProperty({
    example: {
      ru: 'Заголовок Детсада 1',
      en: 'Kindergarten title 1',
      ky: 'Детсад заголовок 1',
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
      ru: 'Текст Детсада 1',
      en: 'Kindergarten text 1',
      ky: 'Детсад текст 1',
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
  @IsEnum(KindergartenTypes)
  @ApiProperty({ example: KindergartenTypes.bishkek })
  kindergarten_type: KindergartenTypes;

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
}

export class UpdateKindergartensDto extends PartialType(
  CreateKindergartensDto,
) {}

export class KindergartensQuery extends PaginationQuery {
  @ApiProperty({ example: KindergartenTypes.bishkek })
  @IsEnum(KindergartenTypes)
  @IsOptional()
  kindergarten_type?: KindergartenTypes;
}

export class ListKindergartensResponseDto {
  @IsArray()
  @ApiProperty()
  items: KindergartenEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}
