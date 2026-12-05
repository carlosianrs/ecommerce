'use server'

import { api } from "./api-client";

export type ParamsRequest<T> = {
  data: T;
  meta?: {
    results: number;
    total_results: number;
    page: number;
    total_page: number;
  }
  status?: number;
}

export type ResponseError = {
  success: boolean;
  message: string;
}

export async function fetcher(url: string) {
  return api.get(url)
    .then((res) => res.data)
}