import { AdminRolesTypes } from '@shared/enums';

export class CreateAdmin {
  username: string;
  passwordHash: string;
  lastPasswordResetDate: Date;
  role: AdminRolesTypes;
}
