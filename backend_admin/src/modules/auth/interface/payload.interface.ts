import { AdminRolesTypes } from '@shared/enums';

export interface IAccessPayload {
  username: string;
  id?: number;
  role: AdminRolesTypes;
}

export interface IRefreshPayload extends IAccessPayload {
  createdAt: Date;
}
