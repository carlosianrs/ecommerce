import { Module } from "@nestjs/common";
import { UserRepository } from "./repositories/user.repository";
import { PrismaService } from "./database.service";
import { CategoryRepository } from "./repositories/category.repository";
import { RoleRepository } from "./repositories/role.repository";
import { ProductRepository } from "./repositories/product.repository";
import { PriceRepository } from "./repositories/price.repository";
import { FavoriteRepository } from "./repositories/favorite.repository";

@Module({
  providers: [
    PrismaService,
    UserRepository,
    CategoryRepository,
    RoleRepository,
    ProductRepository,
    PriceRepository,
    FavoriteRepository
  ],
  exports: [
    UserRepository,
    CategoryRepository,
    RoleRepository,
    ProductRepository,
    PriceRepository,
    FavoriteRepository
  ]
})
export class DatabaseModule {}