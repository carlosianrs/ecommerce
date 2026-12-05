'use server'

import { api } from "./api-client";
import { ResponseError } from "./session";

type ResponseSign = {
  access_token: string;
  refresh_token: string;
  expires_in: string;
  status: number;
}

type Sign = {
  name?: string;
  email?: string;
  username?: string;
  password?: string;
}

export async function signIn(params: Sign): Promise<ResponseSign & ResponseError> {
  return await api.post('/auth/sign-in', {
    email: params.email,
    password: params.password,
  })
    .then(({ data, status }) => ({ ...data, status }))
    .catch(err => ({ status: err?.status, success: false, message: err.message }))
}

export async function signUp(params: Sign): Promise<ResponseSign & ResponseError> {
  return await api.post('/auth/sign-up', {
    name: params.name,
    username: params.username,
    email: params.email,
    password: params.password,
  })
    .then(({ data, status }) => ({ ...data, status }))
    .catch(err => ({ status: err?.status, success: false, message: err.message }))
}