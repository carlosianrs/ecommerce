import { Phone } from "./contact.type";

export type User = {
  id_user: number;
  name: string;
  email: string;
  username: string;
  password: string;
  date_birth: Date;
  refresh_token: string | null;
  created_at: Date;
  updated_at: Date;
  Phone?: Phone;
}

export type UserUpdate = {
  name?: string;
  email?: string;
  username?: string;
  password?: string;
  date_birth?: Date;
  refresh_token?: string | null;
}

export type UserCreate = {
  name: string;
  email: string;
  username: string;
  password: string;
  date_birth: Date | null;
  refresh_token: string | null;
  role_id: number;
}