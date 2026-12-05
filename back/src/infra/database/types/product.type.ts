import { Category } from "./category.type";

export type Product = {
  id_product: number;
  name: string;
  description: string;
  user_created_id: number;
  user_updated_id: number | null;
  created_at: Date;
  updated_at: Date;
}

export type RelationProduct = {
  Categories?: Category[];
  Prices?: any[];
}

export type ProductUpdate = {
  name: string;
  description: string;
  categories: number[];
  user_updated_id: number | null;
}

export type ProductCreate = {
  name: string;
  description: string;
  categories: number[];
  user_created_id: number;
}