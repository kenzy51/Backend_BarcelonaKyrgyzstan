import { IS_PUBLIC_KEY } from '@constants/index';
import { SetMetadata } from '@nestjs/common';

export const IsPublic = (isPublic = true) =>
  SetMetadata(IS_PUBLIC_KEY, isPublic);
