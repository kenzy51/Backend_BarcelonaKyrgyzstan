import { IsString, MaxLength, MinLength } from 'class-validator';
import { Transform } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class PersonalInfoDto {
  @IsString()
  @MinLength(1)
  @MaxLength(100)
  @Transform((param) => param.value.trim())
  @ApiProperty()
  firstName: string;

  @IsString()
  @MinLength(1)
  @MaxLength(100)
  @Transform((param) => param.value.trim())
  @ApiProperty()
  lastName: string;
}
