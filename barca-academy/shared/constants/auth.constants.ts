import { UserEntity } from '@src/entities';

export enum AuthGuardType {
  Jwt = 'jwt',
}

export interface TokenPair {
  accessToken: string;
  refreshToken: string;
  user?: UserEntity;
}
