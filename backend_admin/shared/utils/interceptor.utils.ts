import { isArray, isURL } from 'class-validator';
import { BadRequestException } from '@nestjs/common';

export function isIdValid(id: any): boolean {
  return typeof id === 'number';
}

export async function validateImages(images: string[]): Promise<void> {
  if (!isArray(images))
    throw new BadRequestException('Поле "images" должно быть массивом');
  const validationPromises = images.map(async (image: string) => {
    if (!isURL(image)) {
      throw new BadRequestException(`Id ${image} must be url (images)`);
    }
  });

  await Promise.all(validationPromises);
}
