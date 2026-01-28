import { IS_EXPERIENCE_KEY } from '@constants/index';
import { SetMetadata } from '@nestjs/common';

export const IsExperienceAdmin = (isPublic = true) =>
  SetMetadata(IS_EXPERIENCE_KEY, isPublic);
