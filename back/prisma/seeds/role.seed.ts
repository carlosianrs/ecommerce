import { PrismaClient } from "@prisma/client";

export async function seedRole(prisma: PrismaClient) {
  const _data = [
    { id_role: 1, name: 'Admnistrador' },
    { id_role: 2, name: 'Cliente' },
    { id_role: 3, name: 'Visitante' },
  ]

  for (const { id_role, ...data } of _data) {
    await prisma.role.upsert({
      where: { id_role },
      update: data,
      create: { ...data, id_role }
    }).catch(err => console.log(err))
  }

  console.log('Seed de função executada com sucesso');
}