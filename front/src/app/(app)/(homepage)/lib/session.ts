'use server'

import { api } from "@/http/api/api-client"
import { ParamsRequest, ResponseError } from "@/http/api/session"

export type Category = {
  id_category: number;
  name: string;
  description: string;
  category_parent_id: number | null;
  user_created_id: number;
  user_updated_id: number | null;
  created_at: Date;
  updated_at: Date | null;
}

export type ProductHome = {
  favorites: Product[];
  recents: Product[];
  trending: Product[];
  offer: Product[];
}

export type Product = {
  id_product: number,
  name: string,
  description: string,
  user_created_id: number,
  user_updated_id: Date | null,
  created_at: Date,
  updated_at: Date | null,
  Prices: {
    id_price: number,
    type: string,
    value: number,
  }[],
  Favorite: Favorite[];
}

type ReqProduct = {
  search?: string;
  created_at?: string;
  updated_at?: string;
  page?: number;
  limit?: number;
}

export type Favorite = {
  product_id: number;
  user_id: number;
  created_at: Date;
}

export async function getCategories(): Promise<ParamsRequest<Category[]> & ResponseError> {
  return api.get('/category', { params: { limit: 20 }})
    .then(({ data, status }) => ({ ...data, status }))
    .catch(err => ({ success: false, message: err.message, status: err.response?.status }))
}

export async function getProducts(params: ReqProduct): Promise<ParamsRequest<Product[]> & ResponseError> {
  return api.get('/product', { params })
    .then(({ data, status }) => ({ ...data, status }))
    .catch(err => ({ success: false, message: err.message, status: err.response?.status }))
}

export async function getFavorites(): Promise<ParamsRequest<Favorite[]> & ResponseError> {
  return api.get('/favorite')
    .then(({ data, status }) => ({ ...data, status }))
    .catch(err => ({ success: false, message: err.message, status: err.response?.status }))
}

export async function getProductsHome(): Promise<ProductHome & ResponseError> {
  return api.get('/product/home')
    .then(({ data, status }) => ({ ...data, status }))
    .catch(err => ({ success: false, message: err.message, status: err.response?.status }))
}

export async function createFavorites(products_id: number[]): Promise<Favorite[] & ResponseError> {
  return api.post('/favorite', { products_id })
    .then(({ data, status }) => ({ ...data, status }))
    .catch(err => ({ success: false, message: err.message, status: err.response?.status }))
}

export async function deleteFavorites(products_id: number[]): Promise<Favorite[] & ResponseError> {
  return api.delete('/favorite', { data: products_id })
    .then(({ data, status }) => ({ ...data, status }))
    .catch(err => ({ success: false, message: err.message, status: err.response?.status }))
}