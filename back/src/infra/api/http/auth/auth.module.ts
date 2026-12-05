import { Module } from "@nestjs/common";
import { JwtModule } from "@nestjs/jwt";
import { AuthController } from "./auth.controller";
import { AuthService } from "./auth.service";
import { DatabaseModule } from "src/infra/database/database.module";

@Module({
  imports: [ JwtModule.register({ global: true }), DatabaseModule],
  controllers: [AuthController],
  providers: [AuthService]
})
export class AuthModule {}