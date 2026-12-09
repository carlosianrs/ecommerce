'use server'

import 'server-only'
import { getUser } from "@/http/api/get-user";
import { serverConfig } from "@/lib/settings";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";

export async function getTokenAuthenticated() {
  const cookiesAuth = await cookies()
  return cookiesAuth.get(serverConfig.TOKEN)?.value
}

export async function deleteToken() {
  const cookiesAuth = await cookies()
  return cookiesAuth.delete(serverConfig.TOKEN)
}

export async function getSession() {
  const token = await getTokenAuthenticated();

  if (!token) return null;

  try {
    const user = await getUser()
    return user;
  } catch (err) {
    return null;
  }
}

export async function auth() {
  const user = await getSession();

  if (!user) {
    redirect('/auth/sign-in');
  }

  return user;
}

export async function logout() {
  await deleteToken()
  redirect('/')
}