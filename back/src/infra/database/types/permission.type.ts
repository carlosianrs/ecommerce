export class Permission {
  id_permission: number;
  name: string;
  create: boolean;
  read: boolean;
  update: boolean;
  delete: boolean;
  access_id: number;
  role_id: number;
  user_created_id: Date;
  user_updated_id: Date | null;
  created_at: Date;
  updated_at: Date | null;
}