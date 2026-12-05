export type Favorite = {
  product_id: number;
  user_id: number;
  created_at: Date;
}

export type FavoriteCreate = {
  products: number[];
  user_id: number;
}