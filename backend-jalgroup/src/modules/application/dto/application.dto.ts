import { IsEmail, IsEnum, IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { ApplicationTypes } from '@shared/enums';

export class CreateApplicationsDto {
  @IsNotEmpty()
  @IsString()
  @ApiProperty({ example: 'tom' })
  username: string;

  @IsNotEmpty()
  @IsEmail()
  @ApiProperty({ example: 'test@mail.com' })
  email: string;

  @IsNotEmpty()
  @IsEnum(ApplicationTypes)
  @ApiProperty({ example: ApplicationTypes.bishkek, enum: ApplicationTypes })
  application_type: ApplicationTypes;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({ example: '996555120656' })
  phone: string;
}
