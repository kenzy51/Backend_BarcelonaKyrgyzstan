import { AuthProvider } from '@constants/auth.constants';
import { UsersStatuses } from '@shared/enums';

export class ExistingUser {
  id: number;
  verifiedEmail: boolean;
  isPasswordSet: boolean;
  updatedAt: Date;
}
export class CreateUser {
  readonly email: string;
  readonly name?: string;
  readonly lastname?: string;
  gg_id?: string;
  fb_id?: string;
  x_id?: string;
  providers: AuthProvider[];
  lastPasswordResetDate: Date;
  status: UsersStatuses;
  destructAt: Date;
}
