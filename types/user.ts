export interface User {
  username: string;
  email: string;
  password: string;
}

export type PublicUser = Omit<User, "password">;
