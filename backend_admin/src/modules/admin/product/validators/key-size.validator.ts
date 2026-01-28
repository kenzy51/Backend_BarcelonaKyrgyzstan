import {
  ProductSizeKeyType,
  ProductsShoesSizeKeyType,
  ProductsSize,
  ProductsType,
} from '@shared/enums';
import {
  registerDecorator,
  ValidationArguments,
  ValidationOptions,
  ValidatorConstraint,
  ValidatorConstraintInterface,
} from 'class-validator';
import { CreateProductsDto } from '../dto';

@ValidatorConstraint({ name: 'isTrueSize', async: false })
class IsTrueSizeConstraint implements ValidatorConstraintInterface {
  private errorStack: string;
  validate(value: any, args: ValidationArguments): boolean {
    this.errorStack = '';
    const dto = args.object as CreateProductsDto;
    if (dto.product_type === ProductsType.clothes) {
      return this.validateClothes(value);
    }
    if (dto.product_type === ProductsType.shoes) {
      return this.validateShoes(value);
    }
    if (dto.product_type === ProductsType.none) {
      return this.validateNone(value);
    }
    return true;
  }

  defaultMessage(args: ValidationArguments) {
    const dto = args.object as CreateProductsDto;
    let defaultMessage = `invalid size type for ${dto.product_type}: `;
    if (this.errorStack) {
      defaultMessage += `${this.errorStack.trim().replace(/,$/, '')}. `;
      if (dto.product_type === ProductsType.shoes)
        defaultMessage += 'Use sizes 28 to 46.';
      if (dto.product_type === ProductsType.clothes)
        defaultMessage += `Use sizes: ${Object.keys(ProductsSize).join(', ')}.`;
      if (dto.product_type === ProductsType.none)
        defaultMessage += 'Do not use a size for this type.';
    }
    return defaultMessage;
  }

  private validateClothes(value: ProductSizeKeyType) {
    Object.keys(value).forEach((key) => {
      if (!ProductsSize[key]) this.errorStack += `${key}, `;
    });
    return !this.errorStack;
  }

  private validateShoes(value: ProductsShoesSizeKeyType) {
    Object.keys(value).forEach((key) => {
      const currentKey = Number(key);
      if (isNaN(currentKey) || currentKey < 28 || currentKey > 46)
        this.errorStack += `${key}, `;
    });
    return !this.errorStack;
  }

  private validateNone(value: ProductsShoesSizeKeyType) {
    this.errorStack += Object.keys(value).join(', ');
    return !this.errorStack;
  }
}

export function IsTrueSize(validationOptions?: ValidationOptions) {
  return function (object: Record<string, any>, propertyName: string) {
    registerDecorator({
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      validator: IsTrueSizeConstraint,
    });
  };
}
