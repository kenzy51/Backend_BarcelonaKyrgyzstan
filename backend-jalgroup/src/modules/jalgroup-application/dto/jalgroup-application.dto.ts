import { IsEmail, IsNotEmpty, IsOptional, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateJalgroupApplicationsDto {
  @IsNotEmpty()
  @IsString()
  @ApiProperty({ example: 'Tom' })
  name: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ example: 'Sample' })
  lastname: string;

  @IsOptional()
  @IsEmail()
  @ApiProperty({ example: 'test@mail.com' })
  email: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({ example: '996555120656' })
  phone: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({ example: 'text' })
  text: string;
}
