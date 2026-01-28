import { ProductsShoesSizeKeyType } from '@shared/enums';
import {
  isNumber,
  registerDecorator,
  ValidationOptions,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';

@ValidatorConstraint({ name: 'isTrueSize', async: false })
class IsValuesIsNumberConstraint implements ValidatorConstraintInterface {
  private errorStack: string;

  validate(value: any): boolean {
    this.errorStack = '';
    return this.validateSize(value);
  }

  defaultMessage() {
    const defaultMessage = `Invalid values type in size: ${this.errorStack}. Values must be a number`;
    return defaultMessage;
  }

  private validateSize(value: ProductsShoesSizeKeyType) {
    Object.keys(value).forEach((key) => {
      if (!isNumber(value[key])) this.errorStack += `${key} = ${value[key]}`;
    });
    return !this.errorStack;
  }
}

export function IsValuesIsNumber(validationOptions?: ValidationOptions) {
  return function (object: Record<string, any>, propertyName: string) {
    registerDecorator({
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      validator: IsValuesIsNumberConstraint,
    });
  };
}
