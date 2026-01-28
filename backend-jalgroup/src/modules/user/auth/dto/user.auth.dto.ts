import {
  IsDate,
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  IsStrongPassword,
  NotContains,
} from 'class-validator';
import { Transform } from 'class-transformer';
import { IsUserEmailUnique } from '@src/modules/user/validators';
import { ApiProperty } from '@nestjs/swagger';
import { AuthProvider } from '@constants/auth.constants';

export class RegisterDto {
  @IsEmail()
  @IsNotEmpty()
  @Transform((param) => param.value.toLowerCase())
  @IsUserEmailUnique()
  @ApiProperty({ example: 'test@user.com' })
  readonly email: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({ example: 'Test' })
  @IsOptional()
  readonly name?: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty({ example: 'Test' })
  @IsOptional()
  readonly lastname?: string;

  @IsStrongPassword({
    minLength: 8,
    minLowercase: 1,
    minUppercase: 1,
    minNumbers: 1,
    minSymbols: 0,
  })
  @NotContains(' ', {
    message: '$property cannot have spaces',
  })
  @IsOptional()
  @ApiProperty({ example: 'IR1descence!' })
  readonly password?: string;

  readonly email_verified?: boolean;

  @IsOptional()
  provider?: AuthProvider;

  gg_id?: string;
  fb_id?: string;
  y_id?: string;
}

class SocialAuthDto {
  @ApiProperty({ example: 'dsaasd.asdasd.asdasd' })
  @IsString()
  @IsNotEmpty()
  token: string;
}

export class GGAuthDto extends SocialAuthDto {
  @ApiProperty({ example: 'Bearer' })
  @IsString()
  @IsNotEmpty()
  type: string;
}

export class YAuthDto {
  @ApiProperty({ example: '132457' })
  @IsString()
  @IsNotEmpty()
  code: string;
}

export class FBAuthDto extends SocialAuthDto {}

export class VKAuthDto extends SocialAuthDto {}

export class RegisterResponseDto {
  @ApiProperty()
  accessToken: string;
}

export class EmailDto {
  @IsEmail()
  @IsNotEmpty()
  @Transform((param) => param.value.toLowerCase())
  @ApiProperty({ example: 'test@user.com' })
  readonly email: string;
}

export class VerifyEmailDto extends EmailDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  readonly verificationCode: string;
}

export class VerifyEmailResponseDto extends EmailDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  readonly email: string;

  @IsDate()
  @IsNotEmpty()
  @ApiProperty()
  readonly nextCodeRequest: Date;
}

export class CreatePasswordDto extends EmailDto {
  @IsStrongPassword({
    minLength: 8,
    minLowercase: 1,
    minUppercase: 1,
    minNumbers: 1,
    minSymbols: 0,
  })
  @NotContains(' ', {
    message: '$property cannot have spaces',
  })
  @IsNotEmpty()
  @ApiProperty()
  readonly password: string;
}

export class ResetPasswordDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  readonly resetToken: string;

  @IsStrongPassword({
    minLength: 8,
    minLowercase: 1,
    minUppercase: 1,
    minNumbers: 1,
    minSymbols: 0,
  })
  @NotContains(' ', {
    message: '$property cannot have spaces',
  })
  @IsNotEmpty()
  @ApiProperty()
  readonly password: string;
}

export class LoginDto extends EmailDto {
  @IsNotEmpty()
  @ApiProperty()
  readonly password: string;
}
