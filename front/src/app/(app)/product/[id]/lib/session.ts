'use server'

import { api } from "@/http/api/api-client";
import { ResponseError } from "@/http/api/session";

export enum ProductSection {
  FAVORITES = 'favorites',
  TRENDING = 'trending',
  OFFER = 'offer',
  RECENTS = 'recents',
}

export type ProductUnit = {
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
  Categories: {
    Category: {
      id_category: number;
      name: string;
      category_parent_id: number;
    }
  }[],
  Favorite: {
    user_id: number;
    product_id: number;
    created_at: Date;
  }
}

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

export type Favorite = {
  product_id: number;
  user_id: number;
  created_at: Date;
}

export async function getProduct(id: number): Promise<ProductUnit & ResponseError> {
  return api.get(`/product/${id}`)
    .then(({ data, status }) => ({ ...data, status }))
    .catch(err => ({ success: false, message: err.message, status: err.response?.status}))
}

export async function getProductsHome(sections: ProductSection[]): Promise<ProductHome & ResponseError> {
  return api.get('/product/home', { params: sections })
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