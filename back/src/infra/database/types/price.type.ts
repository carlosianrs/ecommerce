import { Product } from "./product.type";

export type Price = {
  id_price: number;
  type: string;
  active: boolean;
  value: number;
  product_id: number;
  user_created_id: number;
  user_updated_id: number | null;
  created_at: Date;
  updated_at: Date;
}

export type RelationPrice = {
  Product?: Product;
}

export type PriceUpdate = {
  type: string;
  active: boolean;
  user_updated_id: number | null;
}

export type PriceCreate = {
  type: string;
  active: boolean;
  value: number;
  product_id: number;
  user_created_id: number;
}
