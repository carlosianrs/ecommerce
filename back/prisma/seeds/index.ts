import { PrismaBetterSqlite3 } from "@prisma/adapter-better-sqlite3";
import { PrismaClient } from "@prisma/client";
import { seedRole } from "./role.seed";
import { seedPermission } from "./permission.seed";
import { seedUser } from "./user.seed";

const adapter = new PrismaBetterSqlite3({ url: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter })

async function main() {
  await seedRole(prisma);
  await seedPermission(prisma);
  await seedUser(prisma);
}

main()
  .then(() => console.log('\n Seed executado com sucesso'))
  .catch((err) => {
    console.log('\n Erro durante execução do seed', err)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })