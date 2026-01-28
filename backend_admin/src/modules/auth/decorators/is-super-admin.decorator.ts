import { IS_SUPER_ADMIN_KEY } from '@constants/index';
import { SetMetadata } from '@nestjs/common';

export const IsSuperAdmin = (isPublic = true) =>
  SetMetadata(IS_SUPER_ADMIN_KEY, isPublic);
