export interface IAccessPayload {
  username: string;
  id: number;
  email: string;
  lastname: string;
}

export interface IRefreshPayload extends IAccessPayload {
  createdAt: Date;
}
