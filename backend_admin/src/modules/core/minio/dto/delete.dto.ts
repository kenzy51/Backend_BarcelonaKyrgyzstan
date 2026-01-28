import { IsNotEmpty, IsString, ValidationArguments } from 'class-validator';

export class DeleteFileDto {
  @IsNotEmpty({
    message: (args: ValidationArguments) => {
      return `${args.property} является обязательным полем`;
    },
  })
  @IsString()
  file: string;
}
