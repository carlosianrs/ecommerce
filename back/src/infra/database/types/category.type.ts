export type Category = {
  id_category: number;
  name: string;
  description: string;
  category_parent_id: number | null;
  user_created_id: number;
  user_updated_id: number | null;
  created_at: Date;
  updated_at: Date;
}

export type RelationCategory = {
  Parent: Category;
  Children: Category[];
}

export type CategoryUpdate = {
  name: string;
  description: string;
  category_parent_id?: number | null;
  user_updated_id: number | null;
}

export type CategoryCreate = {
  name: string;
  description: string;
  category_parent_id?: number | null;
  user_created_id: number;
}