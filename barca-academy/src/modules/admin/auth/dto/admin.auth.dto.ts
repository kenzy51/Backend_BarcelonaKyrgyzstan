import { IsNotEmpty, NotContains } from 'class-validator';
import { Transform } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

export class LoginAdminDto {
  @IsNotEmpty()
  @Transform((param) => param.value.toLowerCase())
  @ApiProperty({ example: 'admintest' })
  readonly username: string;

  @NotContains(' ', {
    message: '$property cannot have spaces',
  })
  @IsNotEmpty()
  @ApiProperty()
  readonly password: string;
}
