import { ApiProperty, PartialType } from '@nestjs/swagger';
import { MultiLanguageDTO } from '@shared/entities';
import { Type } from 'class-transformer';
import {
  ArrayNotEmpty,
  IsArray,
  IsDefined,
  IsNotEmpty,
  IsNotEmptyObject,
  IsNumberString,
  IsObject,
  IsOptional,
  IsUrl,
  ValidateIf,
  ValidateNested,
  ValidationArguments,
} from 'class-validator';
import { BannerExpDto, ResourcesDto, VideoExpDto } from '@shared/dto';

export class CreateTheProjectDTO {
  @IsDefined()
  @IsNotEmptyObject()
  @IsObject()
  @ValidateNested()
  @Type(() => MultiLanguageDTO)
  @ApiProperty({
    example: {
      ru: 'Заголовок Информации о Проекте  1',
      en: 'About the project title 1',
      ky: 'Проект Информациясы заголовок 1',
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
      ru: 'Текст Для Ифнормации о проекте 1',
      en: 'About the project text 1',
      ky: 'Проект Информациясы Текст 1',
    },
  })
  text: MultiLanguageDTO;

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
  @IsNotEmptyObject()
  @IsObject()
  @ValidateNested()
  @Type(() => BannerExpDto)
  @ApiProperty({
    type: BannerExpDto,
    example: {
      ruId: 1,
      enId: 2,
      kyId: 3,
    },
  })
  banners: BannerExpDto;

  @IsArray()
  @IsUrl(
    {},
    {
      each: true,
      message: 'Each item in the array must be a URL address',
    },
  )
  @ApiProperty({
    type: [String],
    isArray: true,
    required: false,
    example: ['https://s3.barcelona.kg/dev/picture'],
  })
  images: string[];

  @IsDefined()
  @ArrayNotEmpty()
  @IsArray()
  @ValidateNested()
  @Type(() => ResourcesDto)
  @ApiProperty({
    example: [
      {
        title: {
          ru: 'Заголовок 1',
          en: 'Title 1',
          ky: 'Заголовок 1',
        },
        text: {
          ru: 'Текст 1',
          en: 'Text 1',
          ky: 'Текст 1',
        },
        btn_link: 'https://google.com',
      },
    ],
  })
  resources: ResourcesDto[];
}

export class UpdateTheProjectDTO extends PartialType(CreateTheProjectDTO) {}

export class TheProjectParamsDTO {
  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsNumberString()
  @ApiProperty({ type: String, required: true })
  id: string;
}
