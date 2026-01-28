import {
  registerDecorator,
  ValidationOptions,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';
import { ConflictException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { UserEntity } from '@src/entities';
import { Repository } from 'typeorm';
import { errorNameEnum } from '@constants/error';

export function IsUserEmailUnique(validationOptions?: ValidationOptions) {
  return function (object: any, propertyName: string) {
    registerDecorator({
      propertyName,
      target: object.constructor,
      options: validationOptions,
      validator: UserEmailUniqueValidator,
    });
  };
}

@ValidatorConstraint({ name: 'EmailUnique', async: true })
@Injectable()
export class UserEmailUniqueValidator implements ValidatorConstraintInterface {
  constructor(
    @InjectRepository(UserEntity)
    private readonly _userRepository: Repository<UserEntity>,
  ) {}
  async validate(value: string) {
    const user = await this._userRepository.findOneBy({ email: value });
    if (!user) {
      return true;
    }
    const isPasswordSet =
      user.passwordHash !== null && !user.verification.emailVerificationCode;
    if (!isPasswordSet) {
      return true;
    }
    throw new ConflictException(errorNameEnum.EMAIL_ALREADY_REGISTERED);
  }
}
