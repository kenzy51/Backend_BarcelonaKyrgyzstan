import {
  IsArray,
  IsDefined,
  IsNotEmptyObject,
  IsNumber,
  IsObject,
  ValidateNested,
} from 'class-validator';
import { ApiProperty, PartialType } from '@nestjs/swagger';
import { BannerExpDto, VideoExpDto, PaginationQuery } from '@shared/dto';
import { ExperienceMainpageEntity } from '@src/entities/experience-mainpage.entity';
import { Type } from 'class-transformer';

export class CreateExperienceMainpagesDto {
  @IsDefined()
  @ValidateNested()
  @Type(() => BannerExpDto)
  @ApiProperty({
    example: {
      ruId: 1,
      enId: 2,
      kyId: 3,
    },
  })
  leftBanner: BannerExpDto;

  @IsDefined()
  @ValidateNested()
  @Type(() => BannerExpDto)
  @ApiProperty({
    example: {
      ruId: 1,
      enId: 2,
      kyId: 3,
    },
  })
  centerBanner: BannerExpDto;

  @IsDefined()
  @ValidateNested()
  @Type(() => BannerExpDto)
  @ApiProperty({
    example: {
      ruId: 1,
      enId: 2,
      kyId: 3,
    },
  })
  rightBanner: BannerExpDto;

  @IsDefined()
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

export class UpdateExperienceMainpagesDto extends PartialType(
  CreateExperienceMainpagesDto,
) {}

export class ExperienceMainpagesQuery extends PaginationQuery {}

export class ListExperienceMainpagesResponseDto {
  @IsArray()
  @ApiProperty()
  items: ExperienceMainpageEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}
