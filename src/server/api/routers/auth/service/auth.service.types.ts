import type { JWT } from 'next-auth/jwt';

import type { LoginInputType } from '../auth.input';

export type AuthToken = JWT & {
  id: string;
  username: string;
  role?: 'admin' | 'employee';
};

export type LoginArgs = {
  input: LoginInputType;
  headers: Headers;
};

export type LogoutArgs = {
  headers: Headers;
  authToken: AuthToken;
};
