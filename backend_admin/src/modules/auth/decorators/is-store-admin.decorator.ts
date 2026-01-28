import { IS_STORE_KEY } from '@constants/index';
import { SetMetadata } from '@nestjs/common';

export const IsStoreAdmin = (isPublic = true) =>
  SetMetadata(IS_STORE_KEY, isPublic);
