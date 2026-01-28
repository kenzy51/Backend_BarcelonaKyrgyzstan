import {
  CreateDateColumn,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import {
  IsEmail,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  IsUrl,
  ValidateNested,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export abstract class AbstractEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn({ type: 'timestamptz' })
  createdAt: Date;

  @UpdateDateColumn({ type: 'timestamptz' })
  updatedAt: Date;
}

export class AddressDTO {
  @IsString()
  @ApiProperty({ example: 'Bishkek' })
  @IsNotEmpty()
  city: string;

  @IsString()
  @ApiProperty({ example: 'Moscow' })
  @IsNotEmpty()
  street: string;

  @IsString()
  @ApiProperty({ example: '52' })
  @IsNotEmpty()
  house: string;

  @IsNumber()
  @ApiProperty({ example: '16' })
  @IsOptional()
  apartment?: number;
}

export class RecepientDTO {
  @IsEmail()
  @ApiProperty({ example: 'test@user.mail' })
  @IsNotEmpty()
  email: string;

  @IsNumber()
  @ApiProperty({ example: '996508619908' })
  @IsNotEmpty()
  phone: number;

  @IsString()
  @ApiProperty({ example: 'Firstname' })
  @IsNotEmpty()
  name: string;

  @IsString()
  @ApiProperty({ example: 'Lastname' })
  @IsNotEmpty()
  lastname: string;

  @ApiProperty()
  @ValidateNested()
  @Type(() => AddressDTO)
  @IsOptional()
  address?: AddressDTO;
}

export class ResourcesDto {
  @IsString()
  @ApiProperty({ example: 'Lastname' })
  @IsNotEmpty()
  title: string;

  @IsString()
  @ApiProperty({ example: 'Lastname' })
  @IsNotEmpty()
  text: string;

  @IsNotEmpty()
  @IsUrl()
  @ApiProperty()
  btn_link: string;
}
