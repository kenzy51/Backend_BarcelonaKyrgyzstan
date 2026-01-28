import {
  IsNotEmpty,
  IsNumberString,
  ValidationArguments,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Transform } from 'class-transformer';

export class ParamsDto {
  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsNumberString()
  @Transform(({ value }) => +value)
  @ApiProperty({ example: '02e383ac-3ef6-452f-a2ab-a60b05aad33b' })
  id: string;
}
