'use server'

import { api } from "@/http/api/api-client";
import { ResponseError } from "@/http/api/session";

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


export async function getProduct(id: number): Promise<ProductUnit & ResponseError> {
  return api.get(`/product/${id}`)
    .then(({ data, status }) => ({ ...data, status }))
    .catch(err => ({ success: false, message: err.message, status: err.response?.status}))
}