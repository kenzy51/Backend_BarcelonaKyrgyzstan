import { IsArray, IsEnum, IsNumber, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { SocialNetworkEntity } from '@src/entities/social-networks.entity';
import { SNTypes, SocialNetworkTypes } from '@shared/enums';
import { PaginationQuery } from '@shared/dto';

export class ListSocialNetworksResponseDto {
  @IsArray()
  @ApiProperty()
  items: SocialNetworkEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}

export class SocialNetworksQuery extends PaginationQuery {
  @ApiProperty({
    example: SocialNetworkTypes.instagram,
    enum: SocialNetworkTypes,
    required: false,
  })
  @IsEnum(SocialNetworkTypes)
  @IsOptional()
  social_network_type?: SocialNetworkTypes;

  @ApiProperty({
    example: SNTypes.bishkek,
    enum: SNTypes,
    required: false,
  })
  @IsEnum(SNTypes)
  @IsOptional()
  type?: SNTypes;
}
