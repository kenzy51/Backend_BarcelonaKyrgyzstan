import {
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsString,
  IsStrongPassword,
  NotContains,
  ValidationArguments,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { AdminRolesTypes } from '@shared/enums';

export class LoginAdminDto {
  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @ApiProperty({ example: 'admintest' })
  readonly username: string;

  @NotContains(' ', {
    message: '$property cannot have spaces',
  })
  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @ApiProperty()
  readonly password: string;
}

export class RegisterDto {
  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsString()
  @ApiProperty({ example: 'Test' })
  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  readonly username: string;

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
  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @ApiProperty()
  readonly password: string;

  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsEnum(AdminRolesTypes)
  @ApiProperty({
    example: AdminRolesTypes.adminExperience,
    enum: AdminRolesTypes,
  })
  role: AdminRolesTypes;
}

export class ResetPasswordDto {
  @IsNumber()
  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @ApiProperty()
  readonly id: number;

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
  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @ApiProperty()
  readonly password: string;
}
