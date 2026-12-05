import { Permission } from "@prisma/client";

export type Role = {
  id_role: number;
  name: string;
  user_created_id: number;
  user_updated_id: number | null;
  created_at: Date;
  updated_at: Date;
}

export type RelationRole = {
  Permissions: Permission[];
}

export type RoleUpdate = {
  name: string;
  user_updated_id: number | null;
  permissions: {
    name: string;
    create: boolean;
    read: boolean;
    update: boolean;
    delete: boolean;
    role_id: number;
  }[];
}

export type RoleCreate = {
  name: string;
  user_created_id: number;
  permissions: {
    name: string;
    create: boolean;
    read: boolean;
    update: boolean;
    delete: boolean;
    role_id: number;
  }[];
}