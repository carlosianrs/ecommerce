import { Module } from "@nestjs/common";
import { AuthModule } from "./auth/auth.module";
import { UserModule } from "./user/user.module";
import { CategoryModule } from "./category/category.module";
import { RoleModule } from "./role/role.module";
import { ProductModule } from "./product/product.module";
import { FavoriteModule } from "./favorite/favorite.module";

@Module({
  imports: [AuthModule, UserModule, CategoryModule, RoleModule, ProductModule, FavoriteModule]
})
export class HttpModule {}