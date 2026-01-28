import {
  IsArray,
  IsDefined,
  IsEnum,
  IsNotEmpty,
  IsNotEmptyObject,
  IsNumber,
  IsObject,
  IsOptional,
  IsString,
  IsUrl,
  ValidateNested,
  ValidationArguments,
} from 'class-validator';
import { ApiProperty, PartialType } from '@nestjs/swagger';
import { PaginationQuery } from '@shared/dto';
import { FinreportEntity } from '@src/entities/finreport.entity';
import { FinreportTypes, QuarterTypes } from '@shared/enums';
import { Transform, Type } from 'class-transformer';
import { MultiLanguageDTO } from '@shared/entities';

export class CreateFinreportsDto {
  @IsDefined()
  @IsNotEmptyObject()
  @IsObject()
  @Type(() => MultiLanguageDTO)
  @ValidateNested()
  @ApiProperty({
    example: {
      ru: 'Заголовок Кафе 1',
      en: 'Finreport title 1',
      ky: 'Кафеси заголовок 1',
    },
  })
  title: MultiLanguageDTO;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsEnum(FinreportTypes)
  @ApiProperty({ example: FinreportTypes.pdf })
  finreport_type: FinreportTypes;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsEnum(QuarterTypes)
  @ApiProperty({ example: QuarterTypes.II })
  quarter_type: QuarterTypes;

  @IsUrl()
  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @ApiProperty({ nullable: false, type: String })
  url: string;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsNumber()
  @ApiProperty()
  year: number;
}
export class UpdateFinreportsDto extends PartialType(CreateFinreportsDto) {}

export class FinreportsQuery extends PaginationQuery {
  @ApiProperty({ example: FinreportTypes.pdf })
  @IsEnum(FinreportTypes)
  @IsOptional()
  finreport_type?: FinreportTypes;

  @ApiProperty({ example: QuarterTypes.II })
  @IsEnum(QuarterTypes)
  @IsOptional()
  quarter_type?: QuarterTypes;

  @ApiProperty()
  @IsNumber()
  @Transform(({ value }) => +value)
  @IsOptional()
  year?: number;

  @ApiProperty()
  @IsString()
  @IsOptional()
  title?: string;
}

export class ListFinreportsResponseDto {
  @IsArray()
  @ApiProperty()
  items: FinreportEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}
