import { IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { EmailDto } from '@src/modules/user/auth/dto/user.auth.dto';

export class ResetPasswordNotifyDto extends EmailDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  readonly link: string;
}

export class VerifyEmailNotifyDto extends EmailDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  readonly code: string;
}
