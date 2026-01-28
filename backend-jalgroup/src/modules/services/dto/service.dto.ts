import { IsEnum, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { ServiceTypes } from '@shared/enums';
import { PaginationQuery } from '@shared/dto';
import {
  CafeEntity,
  CampEntity,
  ChampionshipEntity,
  ClinicEntity,
  MuseumEntity,
} from '@src/entities';

export class ServicesQuery extends PaginationQuery {
  @ApiProperty({ example: ServiceTypes.bishkek, enum: ServiceTypes })
  @IsEnum(ServiceTypes)
  @IsOptional()
  service_type?: ServiceTypes;
}

export class GetServicesBishkekResponseDto {
  @ApiProperty()
  cafe: CafeEntity;

  @ApiProperty()
  museum: MuseumEntity;

  @ApiProperty()
  clinic: ClinicEntity;

  @ApiProperty()
  championship: ChampionshipEntity;
}

export class GetServicesJalalAbadResponseDto {
  @ApiProperty()
  cafe: CafeEntity;

  @ApiProperty()
  camp: CampEntity;

  @ApiProperty()
  clinic: ClinicEntity;

  @ApiProperty()
  championship: ChampionshipEntity;
}
