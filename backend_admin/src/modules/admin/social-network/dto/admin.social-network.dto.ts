import {
  IsArray,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  IsUrl,
  ValidationArguments,
} from 'class-validator';
import { ApiProperty, PartialType } from '@nestjs/swagger';
import { PaginationQuery } from '@shared/dto';
import { SocialNetworkEntity } from '@src/entities/social-networks.entity';
import { SNTypes, SocialNetworkTypes } from '@shared/enums';

export class CreateSocialNetworksDto {
  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsString()
  @ApiProperty({ example: 'Barca' })
  title: string;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsUrl()
  @ApiProperty({ example: 'https://aws.com/s3/bucket=0b1feApbeTO' })
  url: string;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsEnum(SocialNetworkTypes)
  @ApiProperty({ example: SocialNetworkTypes.instagram })
  social_network_type: SocialNetworkTypes;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsEnum(SNTypes)
  @ApiProperty({ example: SNTypes.news, enum: SNTypes })
  type: SNTypes;
}

export class UpdateSocialNetworksDto extends PartialType(
  CreateSocialNetworksDto,
) {}

export class SocialNetworksQuery extends PaginationQuery {
  @ApiProperty({
    example: SocialNetworkTypes.instagram,
    enum: SocialNetworkTypes,
  })
  @IsEnum(SocialNetworkTypes)
  @IsOptional()
  social_network_type?: SocialNetworkTypes;

  @ApiProperty({ example: SNTypes.news, enum: SNTypes })
  @IsEnum(SNTypes)
  @IsOptional()
  type?: SNTypes;
}

export class ListSocialNetworksResponseDto {
  @IsArray()
  @ApiProperty()
  items: SocialNetworkEntity[];

  @IsNumber()
  @ApiProperty()
  amount: number;
}
