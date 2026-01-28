import {
  IsArray,
  IsDefined,
  IsNotEmptyObject,
  IsNumber,
  IsObject,
  IsOptional,
  ValidateIf,
  ValidateNested,
} from 'class-validator';
import { ApiProperty, PartialType } from '@nestjs/swagger';
import { PaginationQuery, VideoExpDto } from '@shared/dto';
import { ChampionshipEntity } from '@src/entities/championship.entity';
import { Type } from 'class-transformer';
import { MultiLanguageDTO } from '@shared/entities';

export class CreateChampionshipsDto {
  @IsDefined()
  @IsNotEmptyObject()
  @IsObject()
  @ValidateNested()
  @Type(() => MultiLanguageDTO)
  @ApiProperty({
    example: {
      ru: 'Заголовок Отеля 1',
      en: 'Championship title 1',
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
      en: 'Championship text 1',
      ky: 'Отель текст 1',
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
  @IsOptional()
  @IsArray()
  @ApiProperty()
  service_items_ids: number[];
}

export class UpdateChampionshipsDto extends PartialType(
  CreateChampionshipsDto,
) {}

export class ChampionshipsQuery extends PaginationQuery {}

export class ListChampionshipsResponseDto {
  @IsArray()
  @ApiProperty()
  items: ChampionshipEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}
