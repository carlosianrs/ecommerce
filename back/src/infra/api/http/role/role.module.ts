import { Module } from "@nestjs/common";
import { DatabaseModule } from "src/infra/database/database.module";
import { RoleController } from "./role.controller";
import { RoleService } from "./role.service";

@Module({
  imports: [DatabaseModule],
  controllers: [RoleController],
  providers: [RoleService],
})
export class RoleModule {}