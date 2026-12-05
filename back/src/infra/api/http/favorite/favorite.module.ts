import { Module } from "@nestjs/common";
import { DatabaseModule } from "src/infra/database/database.module";
import { FavoriteController } from "./favorite.controller";
import { FavoriteService } from "./favorite.service";

@Module({
  imports: [DatabaseModule],
  controllers: [FavoriteController],
  providers: [FavoriteService]
})
export class FavoriteModule {}