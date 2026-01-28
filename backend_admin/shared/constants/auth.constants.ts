import { AdminRolesTypes } from '@shared/enums';

export enum AuthGuardType {
  JwtAccess = 'access',
  JwtRefresh = 'refresh',
}

export enum AuthProvider {
  google = 'google',
  facebook = 'facebook',
  yandex = 'yandex',
  local = 'local',
}

export const IS_PUBLIC_KEY = Symbol('public_decorator');

export interface AccessToken {
  accessToken: string;
}
export interface TokenPair extends AccessToken {
  refreshToken: string;
  role?: AdminRolesTypes;
}

export const IS_EXPERIENCE_KEY = Symbol('experience_decorator');
export const IS_JALGROUP_KEY = Symbol('jalgroup_decorator');
export const IS_STORE_KEY = Symbol('store_decorator');
export const IS_SUPER_ADMIN_KEY = Symbol('superadmin_decorator');
