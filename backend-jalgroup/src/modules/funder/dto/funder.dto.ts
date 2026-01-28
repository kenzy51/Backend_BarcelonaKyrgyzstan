import { IsArray, IsEnum, IsNumber, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { FundersStatuses, FunderTypes } from '@shared/enums';
import { PaginationQuery } from '@shared/dto';
import { FunderEntity } from '@src/entities/funder.entity';

export class FundersQuery extends PaginationQuery {
  @ApiProperty({
    example: FundersStatuses.active,
    enum: FundersStatuses,
    required: false,
  })
  @IsEnum(FundersStatuses)
  @IsOptional()
  status?: FundersStatuses;

  @ApiProperty({
    example: FunderTypes.barca_experience,
    enum: FunderTypes,
    required: false,
  })
  @IsEnum(FunderTypes)
  @IsOptional()
  funder_type?: FunderTypes;
}

export class ListFundersResponseDto {
  @IsArray()
  @ApiProperty()
  items: FunderEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}
