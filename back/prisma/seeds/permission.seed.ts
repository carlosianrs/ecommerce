import { PrismaClient } from "@prisma/client";

export async function seedPermission(prisma: PrismaClient) {
  const _data = [
    { id_permission: 1, name: 'category', create: true, read: true, update: true, delete: true, role_id: 1 },
    { id_permission: 2, name: 'price', create: true, read: true, update: true, delete: true, role_id: 1 },
    { id_permission: 3, name: 'product', create: true, read: true, update: true, delete: true, role_id: 1 },
    { id_permission: 4, name: 'role', create: true, read: true, update: true, delete: true, role_id: 1 },
    { id_permission: 5, name: 'user', create: true, read: true, update: true, delete: true, role_id: 1 },
    { id_permission: 6, name: 'category', create: false, read: true, update: false, delete: false, role_id: 2 },
    { id_permission: 7, name: 'price', create: false, read: true, update: false, delete: false, role_id: 2 },
    { id_permission: 8, name: 'product', create: false, read: true, update: false, delete: false, role_id: 2 },
    { id_permission: 9, name: 'role', create: false, read: true, update: false, delete: false, role_id: 2 },
    { id_permission: 10, name: 'user', create: false, read: false, update: false, delete: false, role_id: 2 },
    { id_permission: 11, name: 'category', create: false, read: true, update: false, delete: false, role_id: 3 },
    { id_permission: 12, name: 'price', create: false, read: true, update: false, delete: false, role_id: 3 },
    { id_permission: 13, name: 'product', create: false, read: true, update: false, delete: false, role_id: 3 },
    { id_permission: 14, name: 'role', create: false, read: true, update: false, delete: false, role_id: 3 },
    { id_permission: 15, name: 'user', create: false, read: false, update: false, delete: false, role_id: 3 },
    { id_permission: 16, name: 'favorite', create: true, read: true, update: true, delete: true, role_id: 1 },
    { id_permission: 17, name: 'favorite', create: true, read: true, update: true, delete: true, role_id: 2 },
    { id_permission: 18, name: 'favorite', create: false, read: false, update: false, delete: false, role_id: 3 },
    { id_permission: 19, name: 'auth', create: true, read: true, update: true, delete: false, role_id: 1 },
    { id_permission: 20, name: 'auth', create: true, read: true, update: true, delete: false, role_id: 2 },
  ]

  for (const { id_permission, ...data } of _data) {
    await prisma.permission.upsert({
      where: { id_permission },
      update: data,
      create: { ...data, id_permission }
    })
  }

  console.log('Seed de permissão executada com sucesso');
}