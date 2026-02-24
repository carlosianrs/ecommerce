import { Module } from "@nestjs/common";
import { UserRepository } from "./repositories/user.repository";
import { PrismaService } from "./database.service";

@Module({
  providers: [PrismaService, UserRepository],
  exports: [UserRepository]
})
export class DatabaseModule {}