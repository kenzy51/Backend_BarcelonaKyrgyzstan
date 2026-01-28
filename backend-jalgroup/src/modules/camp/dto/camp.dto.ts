import { IsArray, IsEnum, IsNumber, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { CampEntity } from '@src/entities/camp.entity';
import { CampTypes } from '@shared/enums';
import { PaginationQuery } from '@shared/dto';

export class ListCampsResponseDto {
  @IsArray()
  @ApiProperty()
  items: CampEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}

export class CampsQuery extends PaginationQuery {
  @ApiProperty({ example: CampTypes.bishkek, enum: CampTypes })
  @IsEnum(CampTypes)
  @IsOptional()
  camp_type?: CampTypes;
}
