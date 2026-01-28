export enum AuthGuardType {
  JwtAccess = 'jwt',
  JwtRefresh = 'refrsh',
  google = 'google',
  facebook = 'facebook',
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
}
