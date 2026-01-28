import {
  IsEmail,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  IsUrl,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateVacancyRepliesDto {
  @IsOptional()
  @IsString()
  @ApiProperty({ example: 'Имя Фамилия Отчество' })
  name: string;

  @IsNotEmpty()
  @IsEmail()
  @ApiProperty({ example: 'test@mail.com' })
  email: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({ example: '996555555555' })
  phone: string;

  @IsNotEmpty()
  @IsUrl()
  @ApiProperty({ example: 'https://s3.barcelona.kg/dev/53910232-2076.pdf' })
  cv: string;

  @IsOptional()
  @IsString()
  @ApiProperty({ example: 'Cover Letter' })
  coverLetter: string;

  @IsNotEmpty()
  @IsNumber()
  @ApiProperty({ example: 1 })
  vacancyId: number;
}
