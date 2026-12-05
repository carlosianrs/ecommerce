import { PrismaClient } from "@prisma/client";
import * as bcrypt from "bcrypt";

export async function seedUser(prisma: PrismaClient) {
  const hashPassword = await bcrypt.hash("senha123", 10)

  const _data = [
    {
      id_user: 1,
      name: 'Administrador',
      email: 'administrador@l2store.com.br',
      username: 'admin',
      password: hashPassword,
      date_birth: null,
      refresh_token: null,
      role_id: 1,
    },
    {
      id_user: 2,
      name: 'Visitante',
      email: 'visitante@l2store.com.br',
      username: 'visitante',
      password: hashPassword,
      date_birth: null,
      refresh_token: null,
      role_id: 3,
    }
  ]

  for (const { id_user, ...data } of _data) {
    await prisma.user.upsert({
      where: { id_user },
      update: data,
      create: { ...data, id_user }
    })
  }

  console.log('Seed de usuário executado com sucesso')
}