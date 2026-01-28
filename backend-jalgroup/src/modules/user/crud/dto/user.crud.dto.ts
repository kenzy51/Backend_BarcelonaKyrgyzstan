import {
  IsOptional,
  IsPhoneNumber,
  IsString,
  IsStrongPassword,
  MaxLength,
  MinLength,
  NotContains,
} from 'class-validator';
import { Transform } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';
import { ReplyReadEntity } from '@src/entities';
import { PaginationQuery } from '@shared/dto';
import { errorNameEnum } from '@constants/error';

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

export class GetReplayDto extends PaginationQuery {}

export class ReplyCommentResponseDto {
  @ApiProperty()
  items: ReplyReadEntity[];

  @ApiProperty()
  amount: number;

  @ApiProperty()
  unread: number;
}

export class PasswordReplaceDto {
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
  @ApiProperty()
  readonly oldPassword: string;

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
  @ApiProperty()
  readonly newPassword: string;
}

export class UpdateUserDto {
  @IsString()
  @ApiProperty({ example: 'Акылбек' })
  @IsOptional()
  name: string;

  @IsString()
  @IsPhoneNumber(null, { message: errorNameEnum.INVALID_PHONE_NUMBER })
  @IsOptional()
  @ApiProperty({ example: '+996555555555', description: 'Use "+" required' })
  phone: string;

  @IsString()
  @ApiProperty({ example: 'улуу Рыспек' })
  @IsOptional()
  lastname: string;
}
