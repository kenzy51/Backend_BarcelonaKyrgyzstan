import { IS_JALGROUP_KEY } from '@constants/index';
import { SetMetadata } from '@nestjs/common';

export const IsJgaAdmin = (isPublic = true) =>
  SetMetadata(IS_JALGROUP_KEY, isPublic);
