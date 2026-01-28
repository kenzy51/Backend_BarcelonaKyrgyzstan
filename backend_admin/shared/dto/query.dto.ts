import { IsNumber, IsOptional } from 'class-validator';
import { Transform } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class PaginationQuery {
  @IsNumber()
  @Transform(({ value }) => +value)
  @IsOptional()
  @ApiProperty({ example: 0, required: false })
  skip?: number;

  @IsNumber()
  @Transform(({ value }) => +value)
  @IsOptional()
  @ApiProperty({ example: 10, required: false })
  limit?: number;
}
