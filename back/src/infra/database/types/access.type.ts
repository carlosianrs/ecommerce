import { Permission } from "@prisma/client";

export type Access = {
  id_access: number;
  name: string;
  user_created_id: number;
  user_updated_id: number | null;
  created_at: Date;
  updated_at: Date;
}

export type RelationAccess = {
  Permissions: Permission[];
}

export type AccessUpdate = {
  name: string;
  user_updated_id: number | null;
}

export type AccessCreate = {
  name: string;
  user_created_id: number;
}