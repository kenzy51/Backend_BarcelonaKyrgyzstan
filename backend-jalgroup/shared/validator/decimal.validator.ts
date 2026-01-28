import {
  registerDecorator,
  ValidationOptions,
  ValidationArguments,
} from 'class-validator';

export function IsDecimal(validationOptions?: ValidationOptions) {
  return function (object: Record<string, any>, propertyName: string) {
    registerDecorator({
      name: 'isDecimal',
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      validator: {
        validate(value: any, args: ValidationArguments) {
          if (value === undefined || value === null) {
            return true;
          }
          if (typeof value !== 'number' && typeof value !== 'string') {
            return false;
          }
          const decimalRegex = /^[+-]?([0-9]*[.])?[0-9]+$/;
          return decimalRegex.test(String(value));
        },
      },
    });
  };
}
