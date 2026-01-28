import { ApiProperty, ApiPropertyOptions } from '@nestjs/swagger';
import { applyDecorators } from '@nestjs/common';

export function ApiFileProperty(
  options?: ApiPropertyOptions,
): PropertyDecorator {
  return applyDecorators(
    ApiProperty({
      type: 'string',
      format: 'binary',
      ...options,
    }),
  );
}
