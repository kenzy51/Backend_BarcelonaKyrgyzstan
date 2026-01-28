import { IsArray, IsEnum, IsNumber, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { FinreportEntity } from '@src/entities/finreport.entity';
import { FinreportTypes, QuarterTypes } from '@shared/enums';
import { PaginationQuery } from '@shared/dto';
import { Transform } from 'class-transformer';

export class ListFinreportsResponseDto {
  @IsArray()
  @ApiProperty()
  items: FinreportEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}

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
}
