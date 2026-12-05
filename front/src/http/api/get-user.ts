'use server'

import { ResponseError } from "./session";
import { api } from "./api-client";
import { cookies } from "next/headers";
import { serverConfig } from "@/lib/settings";
import { importSPKI, jwtVerify } from "jose";

export type User = {
  email: string;
  name: string;
  id_user: number;
  username: string;
  password: string;
  date_birth: Date;
  refresh_token: string;
}

export async function getUser(): Promise<User & ResponseError> {
  return await api.get('/auth/user')
    .then(({ data, status }) => ({ ...data, status }))
    .catch(err => ({ success: false, message: err.message, status: err.response?.status }))
}

export async function refreshToken(): Promise<User & ResponseError> {
  return await api.get('/auth/refresh')
    .then(({ data, status }) => ({ ...data, status }))
    .catch(err => ({ success: false, message: err.message, status: err.response?.status }))
}

export async function middleware() {
  const cookiesAuth = await cookies()
  const token = cookiesAuth.get(serverConfig.TOKEN)?.value

  if (!token) throw new Error('Token inválido')

  const public_key = await importSPKI(serverConfig.rt_token!, 'RS256')
  const { payload } = await jwtVerify(token, public_key)

  return payload;
}